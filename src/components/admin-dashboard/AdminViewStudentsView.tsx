import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Sliders,
  Search,
  Loader2,
  Edit,
  ArrowRightLeft,
  Eye,
  EyeOff,
  Lock,
  X,
  ShieldCheck,
  AlertCircle,
  Trash2,
  CheckSquare,
  Square,
  CheckCircle2,
} from "lucide-react";
import type { StudentItem } from "../../types/dashboard";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

interface AdminViewStudentsViewProps {
  students: StudentItem[];
  isBlockCustomizationMode: boolean;
  setIsBlockCustomizationMode: React.Dispatch<React.SetStateAction<boolean>>;
  studentSearchQuery: string;
  setStudentSearchQuery: (q: string) => void;
  availableBlocks: string[];
  selectedStudentBlockFilter: string;
  setSelectedStudentBlockFilter: (b: string) => void;
  isLoadingQuizzes: boolean;
  filteredStudents: StudentItem[];
  onlineStudentKeys: Set<string>;
  handleOpenMoveBlockModal: (st: StudentItem) => void;
  handleDeleteStudent?: (st: StudentItem) => Promise<void> | void;
  handleBulkMoveStudentsBlock?: (
    targetStudents: StudentItem[],
    newBlock: string
  ) => Promise<void>;
  handleBulkDeleteStudents?: (targetStudents: StudentItem[]) => Promise<void>;
}

export const AdminViewStudentsView: React.FC<AdminViewStudentsViewProps> = ({
  students,
  isBlockCustomizationMode,
  setIsBlockCustomizationMode,
  studentSearchQuery,
  setStudentSearchQuery,
  availableBlocks,
  selectedStudentBlockFilter,
  setSelectedStudentBlockFilter,
  isLoadingQuizzes,
  filteredStudents,
  onlineStudentKeys,
  handleOpenMoveBlockModal,
  handleDeleteStudent,
  handleBulkMoveStudentsBlock,
  handleBulkDeleteStudents,
}) => {
  const { user } = useAuth();
  const [visibleStudentLimit, setVisibleStudentLimit] = useState(30);
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [isBulkMoveModalOpen, setIsBulkMoveModalOpen] = useState(false);
  const [bulkTargetBlock, setBulkTargetBlock] = useState("");
  const [isProcessingBulkMove, setIsProcessingBulkMove] = useState(false);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [isProcessingBulkDelete, setIsProcessingBulkDelete] = useState(false);
  const [bulkStatusMsg, setBulkStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    setVisibleStudentLimit(30);
    setSelectedStudentIds(new Set());
  }, [studentSearchQuery, selectedStudentBlockFilter]);

  const visibleStudents = useMemo(
    () => filteredStudents.slice(0, visibleStudentLimit),
    [filteredStudents, visibleStudentLimit]
  );

  const selectedStudentsList = useMemo(
    () => filteredStudents.filter((s) => selectedStudentIds.has(s.id)),
    [filteredStudents, selectedStudentIds]
  );
  const selectedAccountsCount = useMemo(
    () => selectedStudentsList.filter((s) => s.hasAccount).length,
    [selectedStudentsList]
  );
  const allVisibleSelected =
    visibleStudents.length > 0 &&
    visibleStudents.every((s) => selectedStudentIds.has(s.id));

  const toggleSelectAllVisible = () => {
    setSelectedStudentIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        visibleStudents.forEach((s) => next.delete(s.id));
      } else {
        visibleStudents.forEach((s) => next.add(s.id));
      }
      return next;
    });
  };

  const toggleSelectStudent = (id: string) => {
    setSelectedStudentIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const executeBulkMoveBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleBulkMoveStudentsBlock || selectedStudentsList.length === 0) return;
    setIsProcessingBulkMove(true);
    try {
      await handleBulkMoveStudentsBlock(selectedStudentsList, bulkTargetBlock);
      const cleanBlock = bulkTargetBlock.trim().toUpperCase();
      setBulkStatusMsg(
        cleanBlock
          ? `Moved ${selectedStudentsList.length} student(s) to Block ${cleanBlock}.`
          : `Cleared block assignment for ${selectedStudentsList.length} student(s).`
      );
      setIsBulkMoveModalOpen(false);
      setBulkTargetBlock("");
      setSelectedStudentIds(new Set());
    } catch (err: any) {
      alert("Failed to update blocks: " + (err?.message || "Unknown error"));
    } finally {
      setIsProcessingBulkMove(false);
    }
  };

  const executeBulkDelete = async () => {
    if (!handleBulkDeleteStudents || selectedAccountsCount === 0) return;
    setIsProcessingBulkDelete(true);
    try {
      await handleBulkDeleteStudents(selectedStudentsList);
      setBulkStatusMsg(`Deleted ${selectedAccountsCount} student account(s).`);
      setIsBulkDeleteModalOpen(false);
      setSelectedStudentIds(new Set());
    } catch (err: any) {
      alert("Failed to delete selected students: " + (err?.message || "Unknown error"));
    } finally {
      setIsProcessingBulkDelete(false);
    }
  };
  const [revealedPasswords, setRevealedPasswords] = useState<Set<string>>(new Set());
  const [authModalStudent, setAuthModalStudent] = useState<StudentItem | null>(null);
  const [adminPasswordInput, setAdminPasswordInput] = useState("");
  const [showAdminPasswordInput, setShowAdminPasswordInput] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState("");
  const [isVerifyingAdmin, setIsVerifyingAdmin] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<StudentItem | null>(null);
  const [isDeletingStudent, setIsDeletingStudent] = useState(false);

  const handleTogglePasswordClick = (st: StudentItem) => {
    if (revealedPasswords.has(st.id)) {
      setRevealedPasswords((prev) => {
        const next = new Set(prev);
        next.delete(st.id);
        return next;
      });
    } else {
      setAuthModalStudent(st);
      setAdminPasswordInput("");
      setAdminAuthError("");
    }
  };

  const handleVerifyAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPasswordInput.trim()) {
      setAdminAuthError("Please enter your admin password.");
      return;
    }

    setIsVerifyingAdmin(true);
    setAdminAuthError("");

    try {
      const adminEmail = user?.email || "admin@gmail.com";
      let isValid = false;

      // 1. Check cached admin password in localStorage if available
      try {
        const pwStore = JSON.parse(localStorage.getItem("mathworkspace_student_passwords") || "{}");
        if (pwStore[adminEmail.toLowerCase()] && pwStore[adminEmail.toLowerCase()] === adminPasswordInput) {
          isValid = true;
        }
      } catch {}

      // 2. Validate via Supabase authentication
      if (!isValid && supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: adminEmail,
          password: adminPasswordInput,
        });
        if (!error) {
          isValid = true;
          try {
            const pwStore = JSON.parse(localStorage.getItem("mathworkspace_student_passwords") || "{}");
            pwStore[adminEmail.toLowerCase()] = adminPasswordInput;
            localStorage.setItem("mathworkspace_student_passwords", JSON.stringify(pwStore));
          } catch {}
        }
      }

      if (isValid) {
        if (authModalStudent) {
          setRevealedPasswords((prev) => new Set(prev).add(authModalStudent.id));
        }
        setAuthModalStudent(null);
        setAdminPasswordInput("");
        setAdminAuthError("");
      } else {
        setAdminAuthError("Incorrect admin password. Please try again.");
      }
    } catch (err: any) {
      setAdminAuthError(err?.message || "Verification failed. Please try again.");
    } finally {
      setIsVerifyingAdmin(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 flex flex-col gap-6 max-w-[1440px] w-full mx-auto pb-24">
      {/* Header Banner */}
      <div className="bg-white border border-[#EAEBED] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#166534] flex items-center justify-center text-white shrink-0 shadow-sm shadow-[#166534]/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                Enrolled Students Directory
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
                Manage registered learners, monitor individual test scores, and
                track overall student performance.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center flex-wrap">
            <button
              type="button"
              onClick={() => setIsBlockCustomizationMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border shadow-xs ${
                isBlockCustomizationMode
                  ? "bg-[#166534] text-white border-[#166534] shadow-[#166534]/20"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:text-[#166534] hover:border-[#166534]/30"
              }`}
              title="Toggle customization controls for block assignments"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Customize</span>
              {isBlockCustomizationMode && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>

            <span className="inline-flex items-center rounded-full bg-[#166534]/10 border border-[#166534]/20 px-3.5 py-1 text-xs font-bold text-[#166534]">
              {students.length} Registered Student
              {students.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={studentSearchQuery}
              onChange={(e) => setStudentSearchQuery(e.target.value)}
              placeholder="Search by student name or email..."
              className="w-full pl-10 pr-4 py-2 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#166534] focus:ring-1 focus:ring-[#166534]"
            />
          </div>
          {studentSearchQuery && (
            <button
              onClick={() => setStudentSearchQuery("")}
              className="text-xs text-gray-500 hover:text-gray-800 underline cursor-pointer"
            >
              Clear search
            </button>
          )}
        </div>
      </div>

      {/* Block Filter Buttons — show when there are blocks */}
      {availableBlocks.length > 0 && (
        <div className="bg-white border border-[#166534]/20 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-gray-500 mr-1">
              Filter by Block:
            </span>
            <button
              onClick={() => setSelectedStudentBlockFilter("all")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                selectedStudentBlockFilter === "all"
                  ? "bg-[#166534] text-white border-[#166534] shadow-sm"
                  : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              All Blocks
            </button>
            {availableBlocks.map((block) => (
              <button
                key={block}
                onClick={() => setSelectedStudentBlockFilter(block)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  selectedStudentBlockFilter === block
                    ? "bg-[#166534] text-white border-[#166534] shadow-sm"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                Block {block}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bulk Status Banner */}
      {bulkStatusMsg && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{bulkStatusMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setBulkStatusMsg(null)}
            className="p-1 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Bulk Action Bar */}
      <AnimatePresence>
        {selectedStudentsList.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-white dark:bg-[#161F30] border-2 border-[#166534]/40 dark:border-emerald-500/40 rounded-2xl p-3.5 sm:px-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#166534] text-white text-xs font-extrabold">
                <CheckSquare className="w-3.5 h-3.5" />
                {selectedStudentsList.length} selected
              </span>
              {selectedStudentsList.length < filteredStudents.length && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedStudentIds(new Set(filteredStudents.map((s) => s.id)))
                  }
                  className="text-xs font-bold text-[#166534] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Select all {filteredStudents.length} filtered
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedStudentIds(new Set())}
                className="text-xs font-semibold text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 underline cursor-pointer"
              >
                Clear selection
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {handleBulkMoveStudentsBlock && (
                <button
                  type="button"
                  onClick={() => {
                    setBulkTargetBlock("");
                    setIsBulkMoveModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#166534] dark:text-emerald-400 bg-[#166534]/10 dark:bg-emerald-950/50 hover:bg-[#166534] hover:text-white border border-[#166534]/25 dark:border-emerald-700/60 transition cursor-pointer"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Move to Block</span>
                </button>
              )}
              {handleBulkDeleteStudents && selectedAccountsCount > 0 && (
                <button
                  type="button"
                  onClick={() => setIsBulkDeleteModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-600 hover:text-white border border-rose-200 dark:border-rose-800 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Selected ({selectedAccountsCount})</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Students Table */}
      {isLoadingQuizzes ? (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#166534] mb-3" />
          <p className="text-xs font-semibold text-gray-600">
            Loading student directory...
          </p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="bg-white border border-[#EAEBED] rounded-3xl p-12 text-center flex flex-col items-center justify-center shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#FFF1F2] border border-[#FFE4E6] flex items-center justify-center text-[#166534] mb-4">
            <Users className="w-8 h-8 stroke-[1.8]" />
          </div>
          <h3 className="text-base font-bold text-[#111827]">
            No Students Found
          </h3>
          <p className="text-xs text-[#6B7280] mt-1 max-w-sm">
            {studentSearchQuery
              ? `No students matching "${studentSearchQuery}". Try a different query.`
              : "No registered students found yet. Once students sign up, their profiles and performance will appear here."}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#EAEBED] dark:border-slate-700 text-xs font-bold uppercase text-[#6B7280] dark:text-slate-400">
                  <th className="pb-3 pl-3 pr-1 w-10">
                    <button
                      type="button"
                      onClick={toggleSelectAllVisible}
                      className="p-1 rounded-lg text-gray-500 dark:text-slate-400 hover:text-[#166534] dark:hover:text-emerald-400 cursor-pointer flex items-center justify-center"
                      title={allVisibleSelected ? "Deselect all visible" : "Select all visible"}
                    >
                      {allVisibleSelected ? (
                        <CheckSquare className="w-4 h-4 text-[#166534] dark:text-emerald-400" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </th>
                  <th className="pb-3 px-4">Student Name</th>
                  <th className="pb-3 px-4">Email Address</th>
                  <th className="pb-3 px-4">Password</th>
                  <th className="pb-3 px-6 text-center w-28">Block</th>
                  <th className="pb-3 px-6 text-center">Joined Date</th>
                  <th className="pb-3 px-6 text-right">Last Active</th>
                  <th className="pb-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] dark:divide-slate-700/60">
                {visibleStudents.map((st) => {
                  const isOnline =
                    onlineStudentKeys.has(st.id.toLowerCase()) ||
                    onlineStudentKeys.has(st.email.toLowerCase());
                  const isSelected = selectedStudentIds.has(st.id);

                  return (
                    <tr
                      key={st.id}
                      className={`transition-colors duration-150 ${
                        isSelected
                          ? "bg-emerald-50/70 dark:bg-emerald-950/25"
                          : "hover:bg-gray-50/80 dark:hover:bg-slate-800/40"
                      }`}
                    >
                      <td className="py-3.5 pl-3 pr-1">
                        <button
                          type="button"
                          onClick={() => toggleSelectStudent(st.id)}
                          className="p-1 rounded-lg text-gray-400 hover:text-[#166534] dark:hover:text-emerald-400 cursor-pointer flex items-center justify-center"
                          aria-label={`Select ${st.name}`}
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-[#166534] dark:text-emerald-400" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            {st.avatarUrl ? (
                              <img
                                src={st.avatarUrl}
                                alt={st.name}
                                className="w-9 h-9 rounded-xl object-cover shrink-0 shadow-xs border border-gray-200"
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-xl bg-[#166534] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                                {st.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            {isOnline && (
                              <span
                                title="Online now"
                                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full shadow-xs animate-pulse ring-1 ring-emerald-500/40"
                              />
                            )}
                          </div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[#111827] dark:text-slate-100">
                                {st.name}
                              </span>
                              {isOnline && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                                  Online
                                </span>
                              )}
                            </div>
                            {st.studentId && (
                              <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400">
                                ID: {st.studentId}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#4B5563] dark:text-slate-300">
                        {st.email}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#4B5563] dark:text-slate-300">
                        {st.password ? (
                          <div className="inline-flex items-center gap-2 bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 px-2.5 py-1 rounded-xl shadow-xs">
                            <span className="font-mono text-xs select-all font-semibold tracking-wider text-gray-800 dark:text-slate-200">
                              {revealedPasswords.has(st.id)
                                ? st.password
                                : "••••••••"}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleTogglePasswordClick(st)}
                              className="p-1 rounded-lg text-gray-400 hover:text-[#166534] dark:hover:text-emerald-400 hover:bg-[#166534]/10 transition cursor-pointer flex items-center justify-center"
                              title={
                                revealedPasswords.has(st.id)
                                  ? "Hide password"
                                  : "View password"
                              }
                            >
                              {revealedPasswords.has(st.id) ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 italic">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-xs font-bold text-center">
                        {isBlockCustomizationMode ? (
                          <button
                            type="button"
                            onClick={() => handleOpenMoveBlockModal(st)}
                            className="group/blk inline-flex items-center gap-1 cursor-pointer transition hover:opacity-80"
                            title="Click to move/change student's block"
                          >
                            {st.block ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md font-bold text-xs bg-[#166534]/10 text-[#166534] border border-[#166534]/20 uppercase group-hover/blk:bg-[#166534] group-hover/blk:text-white transition">
                                {st.block}
                                <Edit className="w-2.5 h-2.5 opacity-60 group-hover/blk:opacity-100" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] text-gray-400 bg-gray-50 border border-dashed border-gray-300 hover:border-[#166534] hover:text-[#166534]">
                                <span>+ Assign</span>
                              </span>
                            )}
                          </button>
                        ) : st.block ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md font-bold text-xs bg-[#166534]/10 text-[#166534] border border-[#166534]/20 uppercase">
                            {st.block}
                          </span>
                        ) : (
                          <span className="text-gray-400 font-normal italic">
                            —
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-xs text-[#6B7280] dark:text-slate-400 text-center">
                        {st.joinedDate}
                      </td>
                      <td className="py-3.5 px-6 text-xs text-[#6B7280] dark:text-slate-400 text-right">
                        {st.lastActive}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {isBlockCustomizationMode && (
                            <button
                              type="button"
                              onClick={() => handleOpenMoveBlockModal(st)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#166534] bg-[#166534]/10 hover:bg-[#166534] hover:text-white border border-[#166534]/20 transition cursor-pointer"
                              title="Move student to another block"
                            >
                              <ArrowRightLeft className="w-3 h-3" />
                              <span>Move</span>
                            </button>
                          )}
                          {st.hasAccount && handleDeleteStudent && (
                            <button
                              type="button"
                              onClick={() => setStudentToDelete(st)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-600 hover:text-white border border-rose-200 dark:border-rose-800 transition cursor-pointer"
                              title="Delete this student account"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete</span>
                            </button>
                          )}
                          {!st.hasAccount && !isBlockCustomizationMode && (
                            <span className="text-[11px] text-gray-400 italic">No Account</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredStudents.length > visibleStudents.length && (
            <div className="pt-4 mt-4 border-t border-gray-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-gray-500 dark:text-slate-400 font-medium">
                Showing {visibleStudents.length} of {filteredStudents.length} students
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVisibleStudentLimit((c) => c + 30)}
                  className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 font-bold text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Load 30 More
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleStudentLimit(filteredStudents.length)}
                  className="px-3 py-1.5 rounded-lg bg-[#166534] text-white font-bold hover:bg-[#14532d] cursor-pointer"
                >
                  Show All ({filteredStudents.length})
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Admin Password Verification Modal */}
      <AnimatePresence>
        {authModalStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#EAEBED] dark:border-slate-700 flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#166534] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#166534]/20">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      Admin Verification
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400">
                      Enter your admin password to view credentials
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalStudent(null);
                    setAdminPasswordInput("");
                    setAdminAuthError("");
                  }}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Student Target Summary */}
              <div className="mt-4 p-3.5 bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-700/60 rounded-2xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500 dark:text-slate-400 font-medium">Student Account:</span>
                  {authModalStudent.studentId && (
                    <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      ID: {authModalStudent.studentId}
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-gray-900 dark:text-white mt-0.5">
                  {authModalStudent.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  {authModalStudent.email}
                </p>
              </div>

              {/* Verification Form */}
              <form onSubmit={handleVerifyAdminPassword} className="mt-4 flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    Admin Password
                  </label>
                  <div className="relative">
                    <input
                      type={showAdminPasswordInput ? "text" : "password"}
                      value={adminPasswordInput}
                      onChange={(e) => {
                        setAdminPasswordInput(e.target.value);
                        if (adminAuthError) setAdminAuthError("");
                      }}
                      placeholder="Enter admin password..."
                      autoFocus
                      className="w-full pl-3.5 pr-10 py-2.5 bg-[#F9FAFB] dark:bg-slate-900/60 border border-gray-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#166534] focus:ring-1 focus:ring-[#166534] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAdminPasswordInput(!showAdminPasswordInput)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 cursor-pointer p-0.5"
                    >
                      {showAdminPasswordInput ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {adminAuthError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-xl text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{adminAuthError}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthModalStudent(null);
                      setAdminPasswordInput("");
                      setAdminAuthError("");
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isVerifyingAdmin}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#166534] hover:bg-[#15803d] active:scale-[0.98] transition shadow-sm shadow-[#166534]/20 cursor-pointer disabled:opacity-50"
                  >
                    {isVerifyingAdmin ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Confirm & View</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Student Confirmation Modal */}
      <AnimatePresence>
        {studentToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#EAEBED] dark:border-slate-700 flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-rose-600/20">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      Delete Student Account
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400">
                      Permanent deletion confirmation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStudentToDelete(null)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 rounded-2xl flex flex-col gap-2">
                <p className="text-xs font-semibold text-rose-800 dark:text-rose-300">
                  Are you sure you want to permanently delete the account of:
                </p>
                <div className="bg-white dark:bg-slate-800/80 p-3 rounded-xl border border-rose-200 dark:border-rose-800/60">
                  <p className="text-sm font-bold text-[#111827] dark:text-white">{studentToDelete.name}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400">{studentToDelete.email}</p>
                  {studentToDelete.studentId && (
                    <p className="text-[11px] font-mono text-blue-600 dark:text-blue-400 mt-1">ID: {studentToDelete.studentId}</p>
                  )}
                </div>
                <p className="text-[11px] text-rose-700 dark:text-rose-400 mt-1">
                  ⚠️ This action will permanently remove the student's account, test submissions, attendance logs, and grading sheet records.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isDeletingStudent}
                  onClick={() => setStudentToDelete(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeletingStudent}
                  onClick={async () => {
                    if (!handleDeleteStudent || !studentToDelete) return;
                    setIsDeletingStudent(true);
                    try {
                      await handleDeleteStudent(studentToDelete);
                      setStudentToDelete(null);
                    } catch (err) {
                      console.error("Failed to delete student:", err);
                    } finally {
                      setIsDeletingStudent(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 active:scale-[0.98] transition shadow-sm shadow-rose-600/20 cursor-pointer disabled:opacity-50"
                >
                  {isDeletingStudent ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirm Delete</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bulk Move Block Modal */}
      <AnimatePresence>
        {isBulkMoveModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#EAEBED] dark:border-slate-700 flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#166534] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#166534]/20">
                    <ArrowRightLeft className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      Move {selectedStudentsList.length} Student{selectedStudentsList.length === 1 ? "" : "s"} to Block
                    </h3>
                    <p className="text-[11px] text-[#6B7280] dark:text-slate-400">
                      Assign or change the block for all selected students
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isProcessingBulkMove}
                  onClick={() => setIsBulkMoveModalOpen(false)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={executeBulkMoveBlock} className="mt-5 space-y-4">
                {availableBlocks.length > 0 && (
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
                      Quick Select Existing Block
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {availableBlocks.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBulkTargetBlock(b)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            bulkTargetBlock.trim().toUpperCase() === b.toUpperCase()
                              ? "bg-[#166534] text-white border-[#166534]"
                              : "bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700"
                          }`}
                        >
                          Block {b}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    Target Block Name
                  </label>
                  <input
                    type="text"
                    value={bulkTargetBlock}
                    onChange={(e) => setBulkTargetBlock(e.target.value)}
                    placeholder="e.g. A, B, C (leave blank to clear)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-sm font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#166534]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={isProcessingBulkMove}
                    onClick={() => setIsBulkMoveModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessingBulkMove}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] transition shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    {isProcessingBulkMove ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <span>Apply to {selectedStudentsList.length} Students</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bulk Delete Confirmation Modal */}
      <AnimatePresence>
        {isBulkDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#EAEBED] dark:border-slate-700 flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-rose-600/20">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      Delete {selectedAccountsCount} Student Account{selectedAccountsCount === 1 ? "" : "s"}?
                    </h3>
                    <p className="text-[11px] text-[#6B7280] dark:text-slate-400">
                      This bulk action cannot be undone
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isProcessingBulkDelete}
                  onClick={() => setIsBulkDeleteModalOpen(false)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 space-y-2">
                <p className="text-xs font-semibold text-rose-800 dark:text-rose-300">
                  Are you sure you want to permanently delete <strong>{selectedAccountsCount}</strong> selected student account{selectedAccountsCount === 1 ? "" : "s"}?
                </p>
                <p className="text-[11px] text-rose-700 dark:text-rose-400">
                  ⚠️ All quiz submissions, attendance logs, and account records for these students will be permanently removed.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isProcessingBulkDelete}
                  onClick={() => setIsBulkDeleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isProcessingBulkDelete}
                  onClick={executeBulkDelete}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 active:scale-[0.98] transition shadow-sm shadow-rose-600/20 cursor-pointer disabled:opacity-50"
                >
                  {isProcessingBulkDelete ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Yes, Delete {selectedAccountsCount}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
