// =====================================================================
// Attendance Management System — Types and Storage Manager
// Real-time synchronization via localStorage + CustomEvents
// =====================================================================

import { isSameStudentName, isSubjectMatch } from "./studentMatching";
import { getStudentIdentifier } from "./quizLockManager";
import { supabase } from "../lib/supabase";

export type AttendanceStatus = "present" | "late" | "absent" | "excused";

export interface AttendanceRecord {
  id: string;
  studentKey: string;      // Normalized student identifier (id or studentId)
  studentId?: string;      // Display student ID (e.g., 2026-0695A)
  studentName: string;
  subjectCode?: string;    // e.g. "MATH 101" or "ALL"
  date: string;            // YYYY-MM-DD (e.g. 2026-11-17)
  status: AttendanceStatus;
  markedAt: string;        // ISO timestamp or HH:mm:ss
  markedBy: "student" | "admin";
  notes?: string;
}

export interface StudentAttendanceIdentifiers {
  studentKey: string;
  studentId: string;
  studentName: string;
  email: string;
  extraKeys: string[];
}

/**
 * Resolves all possible identifier representations for a student user:
 * auth UUID, student_id, id_number, email, display name, and any matched
 * grading sheet record IDs (e.g. st-0, 2023-00076) from local grading data.
 */
export function getAllStudentIdentifiers(user: any): StudentAttendanceIdentifiers {
  const studentKey = getStudentIdentifier(user);
  const studentName = (user?.name || user?.fullName || user?.studentName || "").toString().trim();
  const studentId = (user?.student_id || user?.id_number || user?.studentId || "").toString().trim();
  const email = (user?.email || "").toString().trim();
  const extraKeys: string[] = [];

  if (user?.id) extraKeys.push(String(user.id));
  if (studentId) extraKeys.push(studentId);
  if (studentKey) extraKeys.push(studentKey);
  if (email) extraKeys.push(email);

  // Look up student in local grading data for official sheet ID and aliases
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_grading_data") : null;
    if (raw) {
      const records = JSON.parse(raw);
      if (Array.isArray(records)) {
        for (const rec of records) {
          const matched = rec.students?.find((st: any) => {
            const stId = (st.studentId || st.id_number || "").toString().trim().toUpperCase();
            const uId = studentId.toUpperCase();
            if (uId && stId && stId === uId) return true;
            if (user?.id && (st.id === user.id || st.userId === user.id)) return true;
            if (studentName && isSameStudentName(st.fullName, studentName)) return true;
            return false;
          });
          if (matched) {
            if (matched.id) extraKeys.push(String(matched.id));
            if (matched.studentId) extraKeys.push(String(matched.studentId));
            if (matched.fullName) extraKeys.push(String(matched.fullName));
          }
        }
      }
    }
  } catch {}

  return {
    studentKey,
    studentId,
    studentName: studentName || user?.email || "Student",
    email,
    extraKeys,
  };
}

/**
 * Intelligent matcher that determines if an AttendanceRecord belongs to a student.
 * Checks key, student ID, email, exact name, fuzzy token name, and aliases,
 * plus subject compatibility via isSubjectMatch.
 */
export function matchesStudentAttendance(
  record: AttendanceRecord,
  identifiers: {
    studentKey?: string;
    studentId?: string;
    studentName?: string;
    email?: string;
    extraKeys?: string[];
  },
  subjectCode?: string
): boolean {
  if (!record) return false;

  const rKey = (record.studentKey || "").trim().toLowerCase();
  const rId = (record.studentId || "").trim().toLowerCase();
  const rName = (record.studentName || "").trim().toLowerCase();

  const targetKey = (identifiers.studentKey || "").trim().toLowerCase();
  const targetId = (identifiers.studentId || "").trim().toLowerCase();
  const targetName = (identifiers.studentName || "").trim().toLowerCase();
  const targetEmail = (identifiers.email || "").trim().toLowerCase();

  let matchStudent = false;

  // 1. Direct studentKey match (either side)
  if (targetKey && (rKey === targetKey || rId === targetKey)) {
    matchStudent = true;
  }
  // 2. Student ID match (e.g. "2023-00076")
  if (!matchStudent && targetId && (rId === targetId || rKey === targetId)) {
    matchStudent = true;
  }
  // 3. Email match
  if (!matchStudent && targetEmail && (rKey === targetEmail || rId === targetEmail)) {
    matchStudent = true;
  }
  // 4. Exact or lower-cased name string match
  if (!matchStudent && targetName && (rName === targetName || rKey === targetName)) {
    matchStudent = true;
  }
  // 5. Intelligent student name match (handles "Last, First Middle" vs "First Middle Last")
  if (!matchStudent && (targetName || identifiers.studentName) && record.studentName) {
    if (isSameStudentName(record.studentName, identifiers.studentName || targetName)) {
      matchStudent = true;
    }
  }
  // 6. Extra keys match (e.g., student IDs or internal IDs found from grading records)
  if (!matchStudent && identifiers.extraKeys && identifiers.extraKeys.length > 0) {
    const normExtras = identifiers.extraKeys.map((k) => (k || "").trim().toLowerCase()).filter(Boolean);
    if (normExtras.includes(rKey) || (rId && normExtras.includes(rId)) || (rName && normExtras.includes(rName))) {
      matchStudent = true;
    }
  }

  if (!matchStudent) return false;

  // Subject matching: if subjectCode is provided and record has subjectCode
  if (subjectCode && subjectCode !== "ALL" && record.subjectCode && record.subjectCode !== "ALL") {
    return isSubjectMatch(record.subjectCode, subjectCode);
  }

  return true;
}

const STORAGE_ATTENDANCE_KEY = "mathworkspace_attendance_records_v1";
const STORAGE_ATTENDANCE_CONFIG_KEY = "mathworkspace_attendance_config_v1";

export interface AttendanceConfig {
  allowSelfCheckIn: boolean; // Controls whether students are permitted to mark their own attendance
  subjectOverrides?: Record<string, boolean>; // Optional per-subject overrides (e.g. { "MATH 101": false })
  subjectSchedules?: Record<string, string[]>; // e.g. { "MATH 101": ["Monday", "Wednesday", "Friday"] }
  dateOverrides?: Record<string, Record<string, boolean>>; // e.g. { "MATH 101": { "2026-11-24": true } }
}

export const ALL_WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export type WeekDayName = typeof ALL_WEEK_DAYS[number];

/**
 * Retrieve the current attendance configuration (defaults to allowSelfCheckIn = true)
 */
export function getAttendanceConfig(): AttendanceConfig {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_ATTENDANCE_CONFIG_KEY) : null;
    if (!raw) return { allowSelfCheckIn: true, subjectOverrides: {}, subjectSchedules: {}, dateOverrides: {} };
    const parsed = JSON.parse(raw);
    return {
      allowSelfCheckIn: typeof parsed.allowSelfCheckIn === "boolean" ? parsed.allowSelfCheckIn : true,
      subjectOverrides: parsed.subjectOverrides || {},
      subjectSchedules: parsed.subjectSchedules || {},
      dateOverrides: parsed.dateOverrides || {},
    };
  } catch (err) {
    console.error("Error reading attendance config:", err);
    return { allowSelfCheckIn: true, subjectOverrides: {}, subjectSchedules: {}, dateOverrides: {} };
  }
}

/**
 * Check if a specific date is an active class session for a subject.
 * Takes into account weekly schedules and specific date overrides (e.g. moved / make-up classes).
 */
export function isDateScheduledForSubject(
  dateStr: string,
  subjectCode: string = "MATH 101"
): {
  isScheduled: boolean;
  isSpecialSession: boolean;
  isCancelled: boolean;
  dayOfWeek: string;
  reason?: string;
} {
  const code = (subjectCode || "MATH 101").trim().toUpperCase();
  const config = getAttendanceConfig();

  // 1. Calculate day of the week
  let dayOfWeek = "Monday";
  try {
    const parts = dateStr.split("-").map(Number);
    const dObj = new Date(parts[0], parts[1] - 1, parts[2]);
    dayOfWeek = ALL_WEEK_DAYS[dObj.getDay()] || "Monday";
  } catch {
    dayOfWeek = "Monday";
  }

  // 2. Check date-specific override (e.g. moved/make-up class opened by admin)
  if (config.dateOverrides && config.dateOverrides[code] && typeof config.dateOverrides[code][dateStr] === "boolean") {
    const override = config.dateOverrides[code][dateStr];
    if (override === true) {
      return {
        isScheduled: true,
        isSpecialSession: true,
        isCancelled: false,
        dayOfWeek,
        reason: "Special / Moved class session opened by instructor",
      };
    } else {
      return {
        isScheduled: false,
        isSpecialSession: false,
        isCancelled: true,
        dayOfWeek,
        reason: "Class session cancelled / closed for this date",
      };
    }
  }

  // 3. Fallback to weekly schedule
  const scheduledDays = getSubjectScheduleDays(code);
  const isRegular = scheduledDays.includes(dayOfWeek);

  return {
    isScheduled: isRegular,
    isSpecialSession: false,
    isCancelled: false,
    dayOfWeek,
    reason: isRegular ? "Regularly scheduled class day" : `No class session scheduled on ${dayOfWeek}s`,
  };
}

/**
 * Admin override for a specific date: opens an unscheduled date (e.g. moved class) or closes a date
 */
export function setDateSessionOverride(
  subjectCode: string,
  dateStr: string,
  override: boolean | null
): AttendanceConfig {
  try {
    const current = getAttendanceConfig();
    const code = subjectCode.trim().toUpperCase();
    const dateOverrides = { ...(current.dateOverrides || {}) };
    const subjectDateOverrides = { ...(dateOverrides[code] || {}) };

    if (override === null) {
      delete subjectDateOverrides[dateStr];
    } else {
      subjectDateOverrides[dateStr] = override;
    }

    dateOverrides[code] = subjectDateOverrides;
    current.dateOverrides = dateOverrides;

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_ATTENDANCE_CONFIG_KEY, JSON.stringify(current));
      window.dispatchEvent(
        new CustomEvent("attendance_config_updated", {
          detail: { config: current, timestamp: Date.now() },
        })
      );
    }
    return current;
  } catch (err) {
    console.error("Error saving date session override:", err);
    return getAttendanceConfig();
  }
}

/**
 * Retrieve the scheduled days of the week for a specific subject
 */
export function getSubjectScheduleDays(subjectCode: string = "MATH 101"): string[] {
  try {
    const config = getAttendanceConfig();
    const code = subjectCode.trim().toUpperCase();
    if (config.subjectSchedules && Array.isArray(config.subjectSchedules[code]) && config.subjectSchedules[code].length > 0) {
      return config.subjectSchedules[code];
    }
    // Default schedules if not customized:
    // MATH 101 -> Monday, Wednesday, Friday
    // MATH 102 -> Tuesday, Thursday
    // MATH 103 -> Monday, Wednesday
    if (code.includes("101")) return ["Monday", "Wednesday", "Friday"];
    if (code.includes("102")) return ["Tuesday", "Thursday"];
    if (code.includes("103")) return ["Monday", "Wednesday"];
    if (code.includes("GEC")) return ["Tuesday", "Thursday"];
    return ["Monday", "Wednesday", "Friday"];
  } catch (err) {
    return ["Monday", "Wednesday", "Friday"];
  }
}

/**
 * Save the scheduled days of the week for a specific subject
 */
export function setSubjectScheduleDays(subjectCode: string, days: string[]): AttendanceConfig {
  try {
    const current = getAttendanceConfig();
    const code = subjectCode.trim().toUpperCase();
    const schedules = { ...(current.subjectSchedules || {}) };
    schedules[code] = days;
    current.subjectSchedules = schedules;
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_ATTENDANCE_CONFIG_KEY, JSON.stringify(current));
      window.dispatchEvent(
        new CustomEvent("attendance_config_updated", {
          detail: { config: current, timestamp: Date.now() },
        })
      );
    }
    return current;
  } catch (err) {
    console.error("Error saving subject schedule:", err);
    return getAttendanceConfig();
  }
}

/**
 * Check if student self check-in is allowed (optionally for a specific subject)
 */
export function isSelfCheckInAllowed(subjectCode?: string): boolean {
  const config = getAttendanceConfig();
  if (subjectCode && subjectCode !== "ALL" && config.subjectOverrides) {
    const code = subjectCode.trim().toUpperCase();
    if (typeof config.subjectOverrides[code] === "boolean") {
      return config.subjectOverrides[code];
    }
  }
  return config.allowSelfCheckIn;
}

/**
 * Update the student self check-in permission (globally or for a specific subject)
 */
export function setAttendanceAllowSelfCheckIn(
  allowed: boolean,
  subjectCode?: string
): AttendanceConfig {
  try {
    const current = getAttendanceConfig();
    if (subjectCode && subjectCode !== "ALL") {
      const overrides = { ...(current.subjectOverrides || {}) };
      overrides[subjectCode.trim().toUpperCase()] = allowed;
      current.subjectOverrides = overrides;
    } else {
      current.allowSelfCheckIn = allowed;
      // If toggling globally, also sync overrides so all subjects follow the global switch
      current.subjectOverrides = {};
    }
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_ATTENDANCE_CONFIG_KEY, JSON.stringify(current));
      window.dispatchEvent(
        new CustomEvent("attendance_config_updated", {
          detail: { config: current, timestamp: Date.now() },
        })
      );
    }
    return current;
  } catch (err) {
    console.error("Error saving attendance config:", err);
    return { allowSelfCheckIn: allowed, subjectOverrides: {} };
  }
}

/**
 * Helper to get today's date formatted as YYYY-MM-DD in local time
 */
export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Friendly subject display name resolver
 */
export function getSubjectDisplayName(subjectCode?: string): string {
  if (!subjectCode) return "Calculus with Analytic Geometry";
  const s = subjectCode.toUpperCase().trim();
  if (s.includes("103") || s.includes("LINEAR")) return "Linear Algebra";
  if (s.includes("102") || s.includes("INTEGRAL")) return "Integral Calculus";
  if (s.includes("101") || s.includes("CALCULUS")) return "Calculus with Analytic Geometry";
  if (s.includes("GEC 4") || s.includes("GEC4")) return "Mathematics in the Modern World";
  return subjectCode;
}

/**
 * Determine a student's officially enrolled subject (e.g. "MATH 101 - 80062", "MATH 103 - 80132", "GEC 4 - 50371")
 */
export function getStudentEnrolledSubject(studentOrUser?: any): string {
  if (!studentOrUser) return "MATH 101";

  // 1. Explicit property if present on user or student item
  const directSub =
    studentOrUser.subjectCode ||
    studentOrUser.subject_code ||
    studentOrUser.enrolledSubject ||
    studentOrUser.subject;
  if (directSub && typeof directSub === "string") {
    const s = directSub.trim().toUpperCase();
    if (s && s !== "ALL" && s !== "UNASSIGNED") {
      return s;
    }
  }

  // 2. Query localStorage mathworkspace_grading_data to find which subject list the student belongs to
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_grading_data") : null;
    if (raw) {
      const records = JSON.parse(raw);
      if (Array.isArray(records)) {
        const studentId = (
          studentOrUser.studentId ||
          studentOrUser.student_id ||
          studentOrUser.id_number ||
          ""
        ).toString().trim().toUpperCase();
        const userId = (studentOrUser.id || "").toString().trim();
        const name = (
          studentOrUser.fullName ||
          studentOrUser.name ||
          studentOrUser.studentName ||
          studentOrUser.email ||
          ""
        ).toLowerCase().trim();

        for (const rec of records) {
          const matched = rec.students?.some((st: any) => {
            const stStudentId = (st.studentId || st.id_number || "").toString().trim().toUpperCase();
            const stInternalId = (st.id || "").toString().trim().toUpperCase();
            if (studentId && (stStudentId === studentId || stInternalId === studentId)) return true;
            if (userId && (st.id === userId || st.userId === userId)) return true;
            if (name && isSameStudentName(st.fullName, name)) return true;
            return false;
          });
          if (matched && rec.subject) {
            const subCode = rec.subject.subjectCode?.trim().toUpperCase() || "";
            const offer = rec.subject.offerNumber?.trim() || "";
            return offer ? `${subCode} - ${offer}` : subCode;
          }
        }
      }
    }
  } catch (err) {
    console.error("Error reading enrolled subject from grading data:", err);
  }

  // Default fallback
  return "MATH 101";
}

/**
 * Retrieve all attendance records
 */
export function getAllAttendanceRecords(): AttendanceRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_ATTENDANCE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Error reading attendance records:", err);
    return [];
  }
}

/**
 * Sync attendance records to Supabase cloud storage (grading_records table)
 * Enables cross-browser, incognito, and multi-device persistence
 */
export async function syncAttendanceToCloud(records?: AttendanceRecord[]): Promise<boolean> {
  if (!supabase) return false;
  try {
    const list = records || getAllAttendanceRecords();
    const config = getAttendanceConfig();
    const { error } = await supabase.from("grading_records").upsert(
      {
        id: "attendance_records_global",
        subject_id: "attendance_records_global",
        subject_code: "ALL",
        offer_number: "ALL",
        grades_published: true,
        data: {
          records: list,
          config: config,
          last_synced_at: new Date().toISOString(),
        },
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (error) {
      console.warn("Could not sync attendance to Supabase:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("Could not sync attendance to Supabase:", err);
    return false;
  }
}

/**
 * Fetch latest attendance records from Supabase cloud storage
 */
export async function fetchAttendanceFromCloud(): Promise<AttendanceRecord[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("grading_records")
      .select("data")
      .eq("id", "attendance_records_global")
      .maybeSingle();

    if (error || !data || !data.data) return null;

    const rowData = typeof data.data === "string" ? JSON.parse(data.data) : data.data;
    if (rowData && Array.isArray(rowData.records)) {
      const cloudRecords = rowData.records as AttendanceRecord[];
      const localRecords = getAllAttendanceRecords();
      const map = new Map<string, AttendanceRecord>();
      for (const r of cloudRecords) {
        if (r && r.id) map.set(r.id, r);
      }
      for (const r of localRecords) {
        if (r && r.id && !map.has(r.id)) {
          map.set(r.id, r);
        }
      }
      const merged = Array.from(map.values());
      try {
        localStorage.setItem(STORAGE_ATTENDANCE_KEY, JSON.stringify(merged));
        if (rowData.config) {
          localStorage.setItem(STORAGE_ATTENDANCE_CONFIG_KEY, JSON.stringify(rowData.config));
        }
      } catch {}

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("attendance_updated", {
            detail: { records: merged, timestamp: Date.now() },
          })
        );
        if (rowData.config) {
          window.dispatchEvent(
            new CustomEvent("attendance_config_updated", {
              detail: { config: rowData.config, timestamp: Date.now() },
            })
          );
        }
        window.dispatchEvent(new Event("storage"));
      }

      return merged;
    }
  } catch (err) {
    console.warn("Could not fetch attendance from Supabase:", err);
  }
  return null;
}

/**
 * Save attendance records and broadcast event locally and to cloud
 */
function saveAttendanceRecords(records: AttendanceRecord[]): void {
  try {
    localStorage.setItem(STORAGE_ATTENDANCE_KEY, JSON.stringify(records));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("attendance_updated", {
          detail: { records, timestamp: Date.now() },
        })
      );
    }
  } catch (err) {
    console.error("Error saving attendance records:", err);
  }

  // Asynchronously sync to Supabase cloud
  syncAttendanceToCloud(records);
}

/**
 * Get attendance for a specific date (defaults to today)
 */
export function getAttendanceForDate(date: string = getTodayDateString()): AttendanceRecord[] {
  const all = getAllAttendanceRecords();
  return all.filter((r) => r.date === date);
}

/**
 * Check a student's attendance status for a specific date
 */
export function getStudentAttendanceForDate(
  studentKey: string,
  date: string = getTodayDateString(),
  subjectCode?: string,
  studentName?: string,
  studentId?: string,
  extraKeys?: string[]
): AttendanceRecord | undefined {
  if (!studentKey && !studentName && !studentId && (!extraKeys || extraKeys.length === 0)) {
    return undefined;
  }
  const records = getAttendanceForDate(date);
  const found = records.find((r) => {
    return matchesStudentAttendance(
      r,
      { studentKey, studentId, studentName, extraKeys },
      subjectCode
    );
  });
  if (found) return found;

  // Fallback: match student regardless of subject variations
  return records.find((r) => {
    return matchesStudentAttendance(
      r,
      { studentKey, studentId, studentName, extraKeys }
    );
  });
}

/**
 * Student self-marks attendance as "present" for today
 */
export function markStudentSelfAttendance(params: {
  studentKey: string;
  studentId?: string;
  studentName: string;
  subjectCode?: string;
  date?: string;
}): { success: boolean; record?: AttendanceRecord; message?: string } {
  // 1. Enforce admin permission: verify if student self attendance is allowed
  if (!isSelfCheckInAllowed(params.subjectCode)) {
    return {
      success: false,
      message: "Student self attendance is currently disabled by the course administrator.",
    };
  }

  // 2. Enforce schedule check: verify if date is a scheduled class session (or admin opened moved/make-up class)
  const date = params.date || getTodayDateString();
  const scheduleCheck = isDateScheduledForSubject(date, params.subjectCode || "MATH 101");
  if (!scheduleCheck.isScheduled) {
    return {
      success: false,
      message: `No class session is scheduled for ${params.subjectCode || "this subject"} on ${date} (${scheduleCheck.dayOfWeek}). If your class was moved or rescheduled, please ask your instructor to open attendance for this session.`,
    };
  }

  const all = getAllAttendanceRecords();

  const existingIndex = all.findIndex((r) => {
    if (r.date !== date) return false;
    return matchesStudentAttendance(
      r,
      {
        studentKey: params.studentKey,
        studentId: params.studentId,
        studentName: params.studentName,
      },
      params.subjectCode
    );
  });

  const now = new Date();
  const timeFormatted = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const newRecord: AttendanceRecord = {
    id: existingIndex >= 0 ? all[existingIndex].id : `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentKey: params.studentKey,
    studentId: params.studentId || (existingIndex >= 0 ? all[existingIndex].studentId : undefined),
    studentName: params.studentName,
    subjectCode: params.subjectCode || "ALL",
    date,
    status: "present",
    markedAt: timeFormatted,
    markedBy: "student",
    notes: "Self-marked present by student",
  };

  if (existingIndex >= 0) {
    all[existingIndex] = newRecord;
  } else {
    all.unshift(newRecord);
  }

  saveAttendanceRecords(all);

  // Broadcast toast alert for admin
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("student_marked_present", {
        detail: newRecord,
      })
    );
  }

  return { success: true, record: newRecord };
}

/**
 * Admin sets or updates a student's attendance manually
 */
export function adminUpdateAttendance(params: {
  studentKey: string;
  studentId?: string;
  studentName: string;
  subjectCode?: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
}): AttendanceRecord {
  const all = getAllAttendanceRecords();

  const existingIndex = all.findIndex((r) => {
    if (r.date !== params.date) return false;
    return matchesStudentAttendance(
      r,
      {
        studentKey: params.studentKey,
        studentId: params.studentId,
        studentName: params.studentName,
      },
      params.subjectCode
    );
  });

  const now = new Date();
  const timeFormatted = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const updatedRecord: AttendanceRecord = {
    id: existingIndex >= 0 ? all[existingIndex].id : `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentKey: params.studentKey,
    studentId: params.studentId || (existingIndex >= 0 ? all[existingIndex].studentId : undefined),
    studentName: params.studentName,
    subjectCode: params.subjectCode || "ALL",
    date: params.date,
    status: params.status,
    markedAt: timeFormatted,
    markedBy: "admin",
    notes: params.notes,
  };

  if (existingIndex >= 0) {
    all[existingIndex] = updatedRecord;
  } else {
    all.unshift(updatedRecord);
  }

  saveAttendanceRecords(all);
  return updatedRecord;
}

/**
 * Admin bulk mark all students as a specific status for a date
 */
export function adminBulkMarkAttendance(
  students: Array<{ studentKey: string; studentId?: string; studentName: string }>,
  date: string,
  status: AttendanceStatus,
  subjectCode: string = "ALL"
): void {
  const all = getAllAttendanceRecords();
  const now = new Date();
  const timeFormatted = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  students.forEach((st) => {
    const existingIndex = all.findIndex((r) => {
      if (r.date !== date) return false;
      return matchesStudentAttendance(
        r,
        {
          studentKey: st.studentKey,
          studentId: st.studentId,
          studentName: st.studentName,
        },
        subjectCode
      );
    });

    const record: AttendanceRecord = {
      id: existingIndex >= 0 ? all[existingIndex].id : `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      studentKey: st.studentKey,
      studentId: st.studentId,
      studentName: st.studentName,
      subjectCode,
      date,
      status,
      markedAt: timeFormatted,
      markedBy: "admin",
    };

    if (existingIndex >= 0) {
      all[existingIndex] = record;
    } else {
      all.push(record);
    }
  });

  saveAttendanceRecords(all);
}

/**
 * Remove an attendance record
 */
export function removeAttendanceRecord(id: string): void {
  const all = getAllAttendanceRecords();
  const filtered = all.filter((r) => r.id !== id);
  saveAttendanceRecords(filtered);
}

/**
 * Remove all attendance records associated with a subject and/or its enrolled students
 */
export function removeAttendanceForSubject(
  subjectCode: string,
  offerNumber?: string,
  students?: Array<{ studentKey?: string; studentId?: string; studentName?: string; id?: string }>
): AttendanceRecord[] {
  const all = getAllAttendanceRecords();
  const subNorm = (subjectCode || "").trim().toUpperCase();
  const offerNorm = (offerNumber || "").trim().toUpperCase();
  const fullSub = offerNorm ? `${subNorm} - ${offerNorm}` : subNorm;

  const studentKeys = new Set<string>();
  const studentNames = new Set<string>();
  const studentIds = new Set<string>();

  if (Array.isArray(students)) {
    students.forEach((st) => {
      if (st.studentKey) studentKeys.add(st.studentKey.toLowerCase().trim());
      if (st.id) studentKeys.add(st.id.toLowerCase().trim());
      if (st.studentId) studentIds.add(st.studentId.toLowerCase().trim());
      if (st.studentName) studentNames.add(st.studentName.toLowerCase().trim());
    });
  }

  const remaining = all.filter((r) => {
    // 1. Direct subject match (e.g. "MATH 101", "MATH 103 - 80132")
    const rSub = (r.subjectCode || "").trim().toUpperCase();
    if (rSub && rSub !== "ALL") {
      if (isSubjectMatch(rSub, subNorm) || isSubjectMatch(rSub, fullSub)) return false;
      if (offerNorm && rSub.includes(offerNorm)) return false;
    }

    // 2. If the record had no subject or was ambiguous, check if it belongs to one of this subject's students
    if (!rSub || rSub === "ALL") {
      const rKey = (r.studentKey || "").toLowerCase().trim();
      const rId = (r.studentId || "").toLowerCase().trim();
      const rName = (r.studentName || "").toLowerCase().trim();

      if (rKey && studentKeys.has(rKey)) return false;
      if (rId && studentIds.has(rId)) return false;
      if (rName && studentNames.has(rName)) return false;
      if (r.studentName && Array.from(studentNames).some((nm) => isSameStudentName(r.studentName, nm))) {
        return false;
      }
    }

    return true;
  });

  saveAttendanceRecords(remaining);

  // Clean up attendance configuration and schedules for the deleted subject
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_ATTENDANCE_CONFIG_KEY) : null;
    if (raw) {
      const config = JSON.parse(raw);
      let changed = false;
      const keysToClean = [subNorm, fullSub];
      if (subNorm.includes(" ")) {
        keysToClean.push(subNorm.replace(/\s+/g, ""));
      }
      keysToClean.forEach((k) => {
        if (config.subjectOverrides && k in config.subjectOverrides) {
          delete config.subjectOverrides[k];
          changed = true;
        }
        if (config.subjectSchedules && k in config.subjectSchedules) {
          delete config.subjectSchedules[k];
          changed = true;
        }
        if (config.dateOverrides && k in config.dateOverrides) {
          delete config.dateOverrides[k];
          changed = true;
        }
      });
      if (changed && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_ATTENDANCE_CONFIG_KEY, JSON.stringify(config));
      }
    }
  } catch (cfgErr) {
    console.warn("Could not clean up attendance config for subject:", cfgErr);
  }

  return remaining;
}

/**
 * Remove all attendance records for a specific student across all dates
 */
export function removeAttendanceForStudent(identifiers: {
  studentKey?: string;
  studentId?: string;
  studentName?: string;
  email?: string;
  id?: string;
}): AttendanceRecord[] {
  const all = getAllAttendanceRecords();
  const targetKey = (identifiers.studentKey || identifiers.id || "").toLowerCase().trim();
  const targetId = (identifiers.studentId || "").toLowerCase().trim();
  const targetName = (identifiers.studentName || "").trim();
  const targetEmail = (identifiers.email || "").toLowerCase().trim();

  const remaining = all.filter((r) => {
    return !matchesStudentAttendance(r, {
      studentKey: targetKey,
      studentId: targetId,
      studentName: targetName,
      email: targetEmail,
    });
  });

  saveAttendanceRecords(remaining);
  return remaining;
}

/**
 * Clear all attendance records globally
 */
export function clearAllAttendanceRecords(): void {
  saveAttendanceRecords([]);
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_ATTENDANCE_CONFIG_KEY);
      localStorage.removeItem(STORAGE_ATTENDANCE_KEY);
    }
  } catch (err) {
    console.warn("Could not clear attendance storage:", err);
  }
}
