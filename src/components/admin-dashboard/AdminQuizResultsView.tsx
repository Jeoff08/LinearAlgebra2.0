import React, { useMemo, useState } from "react";
import {
  BarChart3,
  RefreshCw,
  Plus,
  Search,
  GraduationCap,
  Eye,
  Archive,
  ArchiveRestore,
} from "lucide-react";
import type { QuizItem, StudentSubmissionItem } from "../../types/dashboard";

interface AdminQuizResultsViewProps {
  fetchQuizzesAndStats: () => void;
  isLoadingQuizzes: boolean;
  handleNavClick: (nav: any) => void;
  resultsViewMode?: "students" | "quizzes";
  setResultsViewMode?: (m: "students" | "quizzes") => void;
  studentSubmissions: StudentSubmissionItem[];
  quizzes?: QuizItem[];
  resultsSearchQuery: string;
  setResultsSearchQuery: (q: string) => void;
  resultsTopicFilter: string;
  setResultsTopicFilter: (t: string) => void;
  filteredSubmissions: StudentSubmissionItem[];
  setSelectedSubmissionForReview: (s: StudentSubmissionItem | null) => void;
  handleDeleteQuiz?: (quizId: string) => void;
  onToggleQuizReview?: (quizId: string, currentStatus?: boolean) => void;
  onBulkToggleQuizReview?: (allow: boolean) => void;
}

export const AdminQuizResultsView: React.FC<AdminQuizResultsViewProps> = ({
  fetchQuizzesAndStats,
  isLoadingQuizzes,
  handleNavClick,
  studentSubmissions,
  resultsSearchQuery,
  setResultsSearchQuery,
  resultsTopicFilter,
  setResultsTopicFilter,
  filteredSubmissions,
  setSelectedSubmissionForReview,
}) => {
  const [archiveTab, setArchiveTab] = useState<"active" | "archived">("active");
  const [archivedSubmissionIds, setArchivedSubmissionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("admin_archived_submission_ids");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const persistArchivedIds = (ids: string[]) => {
    setArchivedSubmissionIds(ids);
    try {
      localStorage.setItem("admin_archived_submission_ids", JSON.stringify(ids));
    } catch (err) {
      console.error("LocalStorage save error:", err);
    }
  };

  const handleArchiveSubmission = (id: string) => {
    if (!archivedSubmissionIds.includes(id)) {
      persistArchivedIds([...archivedSubmissionIds, id]);
    }
  };

  const handleRestoreSubmission = (id: string) => {
    persistArchivedIds(archivedSubmissionIds.filter((item) => item !== id));
  };

  const handleArchiveAllDisplayed = () => {
    if (displayedSubmissions.length === 0) return;
    if (
      !window.confirm(
        `Archive all ${displayedSubmissions.length} displayed student score(s)? You can view or restore them anytime in the Archived tab.`
      )
    ) {
      return;
    }
    const merged = Array.from(
      new Set([...archivedSubmissionIds, ...displayedSubmissions.map((s) => s.id)])
    );
    persistArchivedIds(merged);
  };

  const activeCount = useMemo(
    () => filteredSubmissions.filter((s) => !archivedSubmissionIds.includes(s.id)).length,
    [filteredSubmissions, archivedSubmissionIds]
  );

  const archivedCount = useMemo(
    () => filteredSubmissions.filter((s) => archivedSubmissionIds.includes(s.id)).length,
    [filteredSubmissions, archivedSubmissionIds]
  );

  const displayedSubmissions = useMemo(() => {
    return filteredSubmissions.filter((s) =>
      archiveTab === "archived"
        ? archivedSubmissionIds.includes(s.id)
        : !archivedSubmissionIds.includes(s.id)
    );
  }, [filteredSubmissions, archiveTab, archivedSubmissionIds]);

  return (
    <div className="p-6 sm:p-8 flex flex-col gap-6 max-w-[1440px] w-full mx-auto pb-24">
      {/* Header Banner */}
      <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#166534] flex items-center justify-center text-white shrink-0 shadow-sm shadow-[#166534]/20">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-slate-100 tracking-tight">
                Quiz Results &amp; Submissions
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-400 mt-1">
                Monitor real-time student quiz performance, individual scores, and detailed answer submissions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={fetchQuizzesAndStats}
              className="px-3.5 py-2.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer border border-transparent dark:border-slate-700"
              title="Refresh submissions"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  isLoadingQuizzes
                    ? "animate-spin text-[#166534] dark:text-emerald-400"
                    : ""
                }`}
              />
              <span>Refresh</span>
            </button>
            <button
              onClick={() => handleNavClick("add-quiz")}
              className="px-4 py-2.5 bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center p-1 bg-gray-100 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setArchiveTab("active")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                archiveTab === "active"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              type="button"
              onClick={() => setArchiveTab("archived")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                archiveTab === "archived"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Archived ({archivedCount})</span>
            </button>
          </div>

          {archiveTab === "active" && displayedSubmissions.length > 0 && (
            <button
              type="button"
              onClick={handleArchiveAllDisplayed}
              className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              title="Archive all displayed student scores"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Archive All</span>
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search student name, email, or quiz..."
              value={resultsSearchQuery}
              onChange={(e) => setResultsSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs text-gray-800 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#166534] dark:focus:ring-emerald-500 w-full sm:w-64"
            />
          </div>

          <select
            value={resultsTopicFilter}
            onChange={(e) => setResultsTopicFilter(e.target.value)}
            className="px-3 py-1.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#166534] dark:focus:ring-emerald-500 cursor-pointer"
          >
            <option value="all">All Topics</option>
            <option value="Linear Algebra">Linear Algebra</option>
            <option value="Calculus 1">Calculus 1</option>
            <option value="Calculus 2">Calculus 2</option>
          </select>
        </div>
      </div>

      {/* STUDENT RESULTS TABLE */}
      {displayedSubmissions.length === 0 ? (
        <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-12 text-center flex flex-col items-center shadow-xs">
          <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center text-[#166534] dark:text-emerald-400 mb-3">
            <GraduationCap className="w-6 h-6 stroke-[1.8]" />
          </div>
          <h4 className="text-base font-bold text-[#111827] dark:text-slate-100">
            {archiveTab === "archived"
              ? "No Archived Student Scores"
              : studentSubmissions.length === 0
              ? "No Student Quiz Results Recorded Yet"
              : "No Matching Submissions Found"}
          </h4>
          <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-1 max-w-sm">
            {archiveTab === "archived"
              ? "Student scores you archive from the Active tab will be stored here."
              : studentSubmissions.length === 0
              ? "When students take and submit a quiz, their names, scores, and submission details will appear here automatically."
              : "Try clearing your search query or topic filter."}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[1000px]">
              <thead>
                <tr className="border-b border-[#EAEBED] dark:border-slate-700 text-xs font-bold uppercase text-[#6B7280] dark:text-slate-400">
                  <th className="pb-3.5 px-4 min-w-[200px]">Student Name</th>
                  <th className="pb-3.5 px-4 min-w-[240px]">Quiz Title</th>
                  <th className="pb-3.5 px-4 whitespace-nowrap">Topic</th>
                  <th className="pb-3.5 px-4 text-center whitespace-nowrap">Score</th>
                  <th className="pb-3.5 px-4 text-center whitespace-nowrap">Time Spent</th>
                  <th className="pb-3.5 px-4 whitespace-nowrap">Submitted At</th>
                  <th className="pb-3.5 px-4 text-right whitespace-nowrap">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] dark:divide-slate-700/60">
                {displayedSubmissions.map((sub) => (
                  <tr
                    key={sub.id}
                    className="hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors duration-150 group"
                  >
                    <td className="py-4 px-4 align-middle">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#166534] text-white flex items-center justify-center text-xs font-bold uppercase shrink-0 shadow-xs">
                          {sub.studentName.slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#111827] dark:text-slate-100 text-sm truncate">
                            {sub.studentName}
                          </p>
                          <p className="text-xs text-[#6B7280] dark:text-slate-400 truncate">
                            {sub.studentEmail}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 align-middle">
                      <span className="font-medium text-[#111827] dark:text-slate-100 line-clamp-1">
                        {sub.quizTitle}
                      </span>
                    </td>

                    <td className="py-4 px-4 align-middle whitespace-nowrap">
                      <span className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-transparent dark:border-slate-700 px-2.5 py-1 rounded-md font-medium">
                        {sub.topic}
                      </span>
                    </td>

                    <td className="py-4 px-4 align-middle text-center whitespace-nowrap">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-md inline-block ${
                          sub.score / sub.totalQuestions >= 0.75
                            ? "bg-green-100 dark:bg-emerald-950/60 text-green-700 dark:text-emerald-300 border border-transparent dark:border-emerald-800"
                            : sub.score / sub.totalQuestions >= 0.5
                            ? "bg-yellow-100 dark:bg-amber-950/60 text-yellow-800 dark:text-amber-300 border border-transparent dark:border-amber-800"
                            : "bg-red-100 dark:bg-rose-950/60 text-red-700 dark:text-rose-300 border border-transparent dark:border-rose-800"
                        }`}
                      >
                        {sub.score} / {sub.totalQuestions}
                      </span>
                    </td>

                    <td className="py-4 px-4 align-middle text-center whitespace-nowrap text-xs text-[#6B7280] dark:text-slate-400">
                      {sub.timeSpentSeconds !== undefined
                        ? `${Math.floor(sub.timeSpentSeconds / 60)}m ${sub.timeSpentSeconds % 60}s`
                        : "—"}
                    </td>

                    <td className="py-4 px-4 align-middle whitespace-nowrap text-xs text-[#6B7280] dark:text-slate-400">
                      {sub.submittedAt}
                    </td>

                    <td className="py-4 px-4 align-middle text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedSubmissionForReview(sub)}
                          className="px-3 py-1.5 bg-[#166534] hover:bg-[#14532d] text-white rounded-xl text-xs font-bold transition shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                        {archiveTab === "active" ? (
                          <button
                            type="button"
                            onClick={() => handleArchiveSubmission(sub.id)}
                            className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer"
                            title="Archive student score"
                          >
                            <Archive className="w-3.5 h-3.5" />
                            <span>Archive</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRestoreSubmission(sub.id)}
                            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer"
                            title="Restore student score"
                          >
                            <ArchiveRestore className="w-3.5 h-3.5" />
                            <span>Restore</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
