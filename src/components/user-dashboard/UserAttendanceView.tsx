import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Clock,
  UserCheck,
  BookOpen,
  AlertCircle,
  History,
  Lock,
  Unlock,
  Filter,
  Check,
  X,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import type { AttendanceRecord } from "../../utils/attendanceManager";
import {
  getTodayDateString,
  getAllAttendanceRecords,
  getStudentAttendanceForDate,
  markStudentSelfAttendance,
  getStudentEnrolledSubject,
  getSubjectDisplayName,
  isSelfCheckInAllowed,
  isDateScheduledForSubject,
  matchesStudentAttendance,
  getAllStudentIdentifiers,
  fetchAttendanceFromCloud,
} from "../../utils/attendanceManager";
import { getStudentIdentifier } from "../../utils/quizLockManager";
import { supabase } from "../../lib/supabase";

interface UserAttendanceViewProps {
  user: any;
  onNavigate?: (navKey: string) => void;
  userEnrolledSubject?: string;
}

type StatusFilterType = "all" | "present" | "late" | "absent" | "excused";

export const UserAttendanceView: React.FC<UserAttendanceViewProps> = ({
  user,
  userEnrolledSubject,
}) => {
  const studentIdentifiers = useMemo(() => getAllStudentIdentifiers(user), [user]);
  const studentKey = studentIdentifiers.studentKey;
  const studentName = studentIdentifiers.studentName;
  const studentIdDisplay = studentIdentifiers.studentId || user?.student_id || user?.id_number || user?.id || "";

  // Strictly enforce the student's officially enrolled subject
  const enrolledSubject = useMemo(() => {
    return userEnrolledSubject || getStudentEnrolledSubject(user);
  }, [userEnrolledSubject, user]);

  const enrolledSubjectName = useMemo(() => {
    return getSubjectDisplayName(enrolledSubject);
  }, [enrolledSubject]);

  const [todayDateStr, setTodayDateStr] = useState<string>(getTodayDateString());
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);
  const [isAllowedSelfCheckIn, setIsAllowedSelfCheckIn] = useState<boolean>(() =>
    isSelfCheckInAllowed(enrolledSubject)
  );
  const [scheduleInfo, setScheduleInfo] = useState(() =>
    isDateScheduledForSubject(todayDateStr, enrolledSubject)
  );
  const [confirmModalOpen, setConfirmModalOpen] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilterType>("all");

  // Sync allowSelfCheckIn and scheduleInfo when enrolled subject changes
  useEffect(() => {
    setIsAllowedSelfCheckIn(isSelfCheckInAllowed(enrolledSubject));
    setScheduleInfo(isDateScheduledForSubject(todayDateStr, enrolledSubject));
  }, [enrolledSubject, todayDateStr]);

  // Sync attendance records
  const loadRecords = () => {
    setRecords(getAllAttendanceRecords());
  };

  useEffect(() => {
    loadRecords();

    // Fetch latest attendance records from Supabase cloud (enables cross-browser & incognito persistence)
    fetchAttendanceFromCloud().then((cloudRecs) => {
      if (cloudRecs && cloudRecs.length > 0) {
        setRecords(cloudRecs);
      }
    });

    const handleUpdate = () => {
      loadRecords();
    };

    const handleConfigUpdate = () => {
      setIsAllowedSelfCheckIn(isSelfCheckInAllowed(enrolledSubject));
      setScheduleInfo(isDateScheduledForSubject(todayDateStr, enrolledSubject));
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (!e.key || e.key === "mathworkspace_attendance_records_v1") {
        loadRecords();
      }
      if (!e.key || e.key === "mathworkspace_attendance_config_v1") {
        handleConfigUpdate();
      }
    };

    window.addEventListener("attendance_updated", handleUpdate);
    window.addEventListener("student_marked_present", handleUpdate);
    window.addEventListener("attendance_config_updated", handleConfigUpdate);
    window.addEventListener("storage", handleStorageChange);

    // Subscribe to realtime attendance updates from Supabase
    let realtimeChannel: any = null;
    if (supabase) {
      realtimeChannel = supabase
        .channel("public:attendance_records_global")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "grading_records",
            filter: "id=eq.attendance_records_global",
          },
          (payload: any) => {
            if (payload?.new?.data?.records) {
              const recs = payload.new.data.records as AttendanceRecord[];
              try {
                localStorage.setItem("mathworkspace_attendance_records_v1", JSON.stringify(recs));
                if (payload.new.data.config) {
                  localStorage.setItem("mathworkspace_attendance_config_v1", JSON.stringify(payload.new.data.config));
                }
              } catch {}
              setRecords(recs);
              if (payload.new.data.config) {
                handleConfigUpdate();
              }
            }
          }
        )
        .subscribe();
    }

    return () => {
      window.removeEventListener("attendance_updated", handleUpdate);
      window.removeEventListener("student_marked_present", handleUpdate);
      window.removeEventListener("attendance_config_updated", handleConfigUpdate);
      window.removeEventListener("storage", handleStorageChange);
      if (realtimeChannel) {
        realtimeChannel.unsubscribe();
      }
    };
  }, [enrolledSubject, todayDateStr]);

  // Check if student is already marked present for today in their enrolled subject
  const todayRecord = useMemo(() => {
    return getStudentAttendanceForDate(
      studentKey,
      todayDateStr,
      enrolledSubject,
      studentName,
      studentIdDisplay,
      studentIdentifiers.extraKeys
    );
  }, [studentKey, todayDateStr, enrolledSubject, studentName, studentIdDisplay, studentIdentifiers.extraKeys, records]);

  // Student's personal attendance history restricted to their enrolled subject
  const myHistory = useMemo(() => {
    let matched = records.filter((r) =>
      matchesStudentAttendance(
        r,
        {
          studentKey,
          studentId: studentIdDisplay,
          studentName,
          email: studentIdentifiers.email,
          extraKeys: studentIdentifiers.extraKeys,
        },
        enrolledSubject
      )
    );

    // If no records match with strict subject filter, show all attendance records belonging to this student
    if (matched.length === 0) {
      matched = records.filter((r) =>
        matchesStudentAttendance(
          r,
          {
            studentKey,
            studentId: studentIdDisplay,
            studentName,
            email: studentIdentifiers.email,
            extraKeys: studentIdentifiers.extraKeys,
          }
        )
      );
    }

    // Deduplicate by date (latest record or admin-marked takes precedence)
    const mapByDate = new Map<string, AttendanceRecord>();
    for (const r of matched) {
      const existing = mapByDate.get(r.date);
      if (!existing) {
        mapByDate.set(r.date, r);
      } else {
        if (r.markedBy === "admin" && existing.markedBy !== "admin") {
          mapByDate.set(r.date, r);
        }
      }
    }

    return Array.from(mapByDate.values()).sort((a, b) =>
      b.date > a.date ? 1 : b.date < a.date ? -1 : 0
    );
  }, [records, studentKey, studentIdDisplay, studentName, studentIdentifiers, enrolledSubject]);

  // Filtered history based on user selection
  const filteredHistory = useMemo(() => {
    if (statusFilter === "all") return myHistory;
    return myHistory.filter((r) => r.status === statusFilter);
  }, [myHistory, statusFilter]);

  // Stats calculation
  const stats = useMemo(() => {
    const total = myHistory.length;
    const presentCount = myHistory.filter((r) => r.status === "present").length;
    const lateCount = myHistory.filter((r) => r.status === "late").length;
    const absentCount = myHistory.filter((r) => r.status === "absent").length;
    const excusedCount = myHistory.filter((r) => r.status === "excused").length;
    const rate = total > 0 ? Math.round(((presentCount + lateCount) / total) * 100) : 100;
    return { total, presentCount, lateCount, absentCount, excusedCount, rate };
  }, [myHistory]);

  // Formatted date string (e.g., Monday, November 30, 2026)
  const formattedToday = useMemo(() => {
    try {
      const d = new Date();
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return todayDateStr;
    }
  }, [todayDateStr]);

  // Handle Request Mark Present: Opens confirmation modal if allowed
  const handleRequestMarkPresent = () => {
    if (!scheduleInfo.isScheduled) {
      setActionSuccessMsg(
        `No class session is scheduled for ${enrolledSubject} today (${scheduleInfo.dayOfWeek}).`
      );
      setTimeout(() => setActionSuccessMsg(null), 5000);
      return;
    }

    if (!isAllowedSelfCheckIn) {
      setActionSuccessMsg("Self check-in is currently closed by the course instructor.");
      setTimeout(() => setActionSuccessMsg(null), 5000);
      return;
    }
    setConfirmModalOpen(true);
  };

  // Handle Execute Mark Present strictly for enrolled subject upon confirmation
  const handleExecuteMarkPresent = () => {
    setConfirmModalOpen(false);

    if (!isAllowedSelfCheckIn) {
      setActionSuccessMsg("Self check-in is currently closed by the course instructor.");
      setTimeout(() => setActionSuccessMsg(null), 5000);
      return;
    }

    const res = markStudentSelfAttendance({
      studentKey,
      studentId: studentIdDisplay,
      studentName,
      subjectCode: enrolledSubject,
      date: todayDateStr,
    });

    if (res.success) {
      setActionSuccessMsg(`Your attendance has been recorded as PRESENT for ${enrolledSubject} today.`);
      loadRecords();
      setTimeout(() => setActionSuccessMsg(null), 5000);
    } else if (res.message) {
      setActionSuccessMsg(res.message);
      setTimeout(() => setActionSuccessMsg(null), 5000);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto w-full pb-12">
      {/* 1. UNIFIED TOP HEADER & TODAY'S SESSION CARD */}
      <div className="bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-5">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">
                Attendance Records
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-slate-700">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {enrolledSubject}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1">
              Official student attendance records and class check-in status.
            </p>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-600 dark:text-slate-300">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{formattedToday}</span>
            </div>
          </div>
        </div>

        {/* Today's Class Session (Moved to the Top inside the header card) */}
        <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-gray-900 dark:text-slate-100">
                  Today's Class Session
                </span>
                <span className="text-xs text-gray-400 dark:text-slate-500">•</span>
                <span className="text-xs font-semibold text-gray-600 dark:text-slate-400">
                  {enrolledSubjectName || enrolledSubject}
                </span>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                {todayRecord ? (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${
                      todayRecord.status === "present"
                        ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                        : todayRecord.status === "late"
                        ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                        : todayRecord.status === "absent"
                        ? "bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                        : "bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    RECORDED AS {todayRecord.status.toUpperCase()} ({todayRecord.markedAt})
                  </span>
                ) : !scheduleInfo.isScheduled ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 border border-gray-200 dark:border-slate-700">
                    <AlertCircle className="w-3.5 h-3.5 text-gray-400" />
                    No Class Scheduled Today ({scheduleInfo.dayOfWeek})
                  </span>
                ) : isAllowedSelfCheckIn ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                    Self Check-In is Open
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 border border-gray-200 dark:border-slate-700">
                    <Lock className="w-3.5 h-3.5 text-gray-400" />
                    Self check-in closed by instructor
                  </span>
                )}

                {todayRecord && (
                  <span className="text-xs text-gray-400 dark:text-slate-500">
                    Method: {todayRecord.markedBy === "admin" ? "Instructor Verified" : "Student Check-in"}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-2 self-start md:self-center">
            {todayRecord ? (
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold ${
                  todayRecord.status === "present"
                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300"
                    : todayRecord.status === "late"
                    ? "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-300"
                    : todayRecord.status === "absent"
                    ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300"
                    : "bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {todayRecord.status === "present"
                    ? "Attendance Complete"
                    : `Marked ${todayRecord.status.toUpperCase()}`}
                </span>
              </div>
            ) : !scheduleInfo.isScheduled ? (
              <button
                disabled
                className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 text-xs font-semibold border border-gray-200 dark:border-slate-700 cursor-not-allowed"
              >
                No Class Session
              </button>
            ) : isAllowedSelfCheckIn ? (
              <button
                onClick={handleRequestMarkPresent}
                className="px-5 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold shadow-xs transition flex items-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Check In Now</span>
              </button>
            ) : (
              <button
                disabled
                className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 text-xs font-semibold border border-gray-200 dark:border-slate-700 cursor-not-allowed flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Check-in Closed</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. STRUCTURED SUMMARY METRICS (Clickable Filters) */}
      <div className="bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400">
              Attendance Summary
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
              Click metric to filter history
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-500 dark:text-slate-400">Overall Rate:</span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {stats.rate}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {/* Total */}
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
              statusFilter === "all"
                ? "bg-gray-100 dark:bg-slate-800 border-gray-400 dark:border-slate-600 ring-2 ring-gray-400/20"
                : "bg-gray-50/70 dark:bg-slate-800/40 border-gray-200 dark:border-slate-800 hover:bg-gray-100/70 dark:hover:bg-slate-800/70"
            }`}
          >
            <span className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">
              Total Sessions
            </span>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-0.5">
              {stats.total}
            </p>
          </button>

          {/* Present */}
          <button
            type="button"
            onClick={() => setStatusFilter("present")}
            className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
              statusFilter === "present"
                ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-600 ring-2 ring-emerald-500/20"
                : "bg-gray-50/70 dark:bg-slate-800/40 border-gray-200 dark:border-slate-800 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                Present
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-0.5">
              {stats.presentCount}
            </p>
          </button>

          {/* Late */}
          <button
            type="button"
            onClick={() => setStatusFilter("late")}
            className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
              statusFilter === "late"
                ? "bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-600 ring-2 ring-amber-500/20"
                : "bg-gray-50/70 dark:bg-slate-800/40 border-gray-200 dark:border-slate-800 hover:bg-amber-50/50 dark:hover:bg-amber-950/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                Late
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-0.5">
              {stats.lateCount}
            </p>
          </button>

          {/* Absent */}
          <button
            type="button"
            onClick={() => setStatusFilter("absent")}
            className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
              statusFilter === "absent"
                ? "bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-600 ring-2 ring-rose-500/20"
                : "bg-gray-50/70 dark:bg-slate-800/40 border-gray-200 dark:border-slate-800 hover:bg-rose-50/50 dark:hover:bg-rose-950/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                Absent
              </span>
              <span className="w-2 h-2 rounded-full bg-rose-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-0.5">
              {stats.absentCount}
            </p>
          </button>

          {/* Excused */}
          <button
            type="button"
            onClick={() => setStatusFilter("excused")}
            className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
              statusFilter === "excused"
                ? "bg-blue-50 dark:bg-blue-950/40 border-blue-400 dark:border-blue-600 ring-2 ring-blue-500/20"
                : "bg-gray-50/70 dark:bg-slate-800/40 border-gray-200 dark:border-slate-800 hover:bg-blue-50/50 dark:hover:bg-blue-950/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                Excused
              </span>
              <span className="w-2 h-2 rounded-full bg-blue-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-0.5">
              {stats.excusedCount}
            </p>
          </button>
        </div>
      </div>

      {/* 4. ATTENDANCE HISTORY TABLE */}
      <div className="bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        {/* Table Toolbar */}
        <div className="px-5 py-3.5 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between bg-gray-50/60 dark:bg-slate-800/40">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-gray-500 dark:text-slate-400" />
            <h3 className="text-sm font-bold text-gray-900 dark:text-slate-100">
              Session History
            </h3>
            <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">
              ({filteredHistory.length} {filteredHistory.length === 1 ? "entry" : "entries"})
            </span>
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <div className="p-10 text-center text-gray-400 dark:text-slate-500">
            <Calendar className="w-8 h-8 mx-auto stroke-1 mb-2.5 opacity-40" />
            <p className="text-xs sm:text-sm font-semibold">
              {statusFilter === "all"
                ? "No attendance records recorded yet."
                : `No records found with status "${statusFilter}".`}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">
              Class session records will appear here as attendance is verified.
            </p>
          </div>
        ) : (
          <>
            {/* MOBILE LIST VIEW (< sm) */}
            <div className="block sm:hidden divide-y divide-gray-100 dark:divide-slate-800">
              {filteredHistory.map((rec, idx) => {
                const isPresent = rec.status === "present";
                const isLate = rec.status === "late";
                const isAbsent = rec.status === "absent";
                const isToday = rec.date === todayDateStr;

                return (
                  <div
                    key={rec.id}
                    className={`p-3.5 space-y-2 ${isToday ? "bg-emerald-50/30 dark:bg-emerald-950/10" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-500 w-5">
                          #{idx + 1}
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white text-xs">
                          {rec.date}
                        </span>
                        {isToday && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                            Today
                          </span>
                        )}
                      </div>
                      <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 text-[10px] font-semibold">
                        {rec.subjectCode || enrolledSubject}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <span
                        className={`inline-flex items-center gap-1.5 font-bold ${
                          isPresent
                            ? "text-emerald-600 dark:text-emerald-400"
                            : isLate
                            ? "text-amber-600 dark:text-amber-400"
                            : isAbsent
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-blue-600 dark:text-blue-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isPresent
                              ? "bg-emerald-500"
                              : isLate
                              ? "bg-amber-500"
                              : isAbsent
                              ? "bg-rose-500"
                              : "bg-blue-500"
                          }`}
                        />
                        {rec.status.toUpperCase()}
                      </span>
                      <span className="text-[11px] text-gray-400 font-mono">
                        {rec.markedAt} • {rec.markedBy === "admin" ? "Admin" : "Self"}
                      </span>
                    </div>

                    {rec.notes && (
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800/50 p-2 rounded-lg">
                        {rec.notes}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* DESKTOP TABLE VIEW (>= sm) */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[550px]">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-800/40 text-[11px] font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-5 w-14">#</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Verification</th>
                    <th className="py-3 px-4">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800/70">
                  {filteredHistory.map((rec, idx) => {
                    const isPresent = rec.status === "present";
                    const isLate = rec.status === "late";
                    const isAbsent = rec.status === "absent";
                    const isToday = rec.date === todayDateStr;

                    return (
                      <tr
                        key={rec.id}
                        className={`hover:bg-gray-50/60 dark:hover:bg-slate-800/30 transition-colors ${
                          isToday ? "bg-emerald-50/20 dark:bg-emerald-950/10" : ""
                        }`}
                      >
                        <td className="py-3.5 px-5 text-gray-400 font-mono">
                          {idx + 1}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-gray-900 dark:text-slate-100">
                            {rec.date}
                          </span>
                          {isToday && (
                            <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                              Today
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="px-2 py-1 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 text-[11px] font-semibold">
                            {rec.subjectCode || enrolledSubject}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold ${
                              isPresent
                                ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50"
                                : isLate
                                ? "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50"
                                : isAbsent
                                ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50"
                                : "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isPresent
                                  ? "bg-emerald-500"
                                  : isLate
                                  ? "bg-amber-500"
                                  : isAbsent
                                  ? "bg-rose-500"
                                  : "bg-blue-500"
                              }`}
                            />
                            {rec.status.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex flex-col">
                            <span className="font-mono text-gray-700 dark:text-slate-300 text-[11px]">
                              {rec.markedAt}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {rec.markedBy === "admin" ? "Instructor Marked" : "Student Self Check-in"}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-gray-500 dark:text-slate-400 text-xs">
                          {rec.notes || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* 5. CONFIRMATION MODAL */}
      <AnimatePresence>
        {confirmModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white dark:bg-[#161F30] rounded-2xl border border-gray-200 dark:border-slate-800 p-6 max-w-md w-full shadow-xl space-y-5"
            >
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  Confirm Class Attendance
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                  You are recording your attendance as <strong>PRESENT</strong> for today's session.
                </p>
              </div>

              {/* Attendance Details Card */}
              <div className="rounded-xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700/60 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-slate-400">Student:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {studentName} {studentIdDisplay ? `(${studentIdDisplay})` : ""}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-slate-400">Course:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {enrolledSubject} {enrolledSubjectName ? `• ${enrolledSubjectName}` : ""}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-slate-400">Session Date:</span>
                  <span className="font-medium text-gray-700 dark:text-slate-300">
                    {formattedToday}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setConfirmModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteMarkPresent}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] shadow-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Confirm Present</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserAttendanceView;
