import React from "react";

const ShimmerBlock: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    className={`relative overflow-hidden bg-gray-200/80 dark:bg-slate-700/60 rounded-xl animate-pulse ${className}`}
  />
);

/** Skeleton matching AdminOverviewView: 3 Circular-Icon Stat Cards + Recent Quiz Takers Table */
export const OverviewDashboardSkeleton: React.FC = () => (
  <div className="p-6 sm:p-7 flex flex-col gap-6 max-w-[1440px] w-full mx-auto pb-12 select-none">
    {/* 3 Stats Metric Cards Row */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[22px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex items-center gap-4"
        >
          <ShimmerBlock className="w-13 h-13 rounded-full shrink-0" />
          <div className="flex flex-col gap-2 min-w-0 flex-1">
            <ShimmerBlock className="h-3 w-24" />
            <ShimmerBlock className="h-7 w-16 rounded-lg" />
          </div>
        </div>
      ))}
    </div>

    {/* Recent Quiz Takers Table Card */}
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-4">
      <div className="flex items-center justify-between">
        <ShimmerBlock className="h-5 w-40 rounded-lg" />
        <ShimmerBlock className="h-4 w-16 rounded-md" />
      </div>
      <div className="border-b border-[#EAEBED] dark:border-slate-700 pb-3 grid grid-cols-3 gap-4">
        <ShimmerBlock className="h-3.5 w-16" />
        <ShimmerBlock className="h-3.5 w-16" />
        <ShimmerBlock className="h-3.5 w-20 ml-auto" />
      </div>
      <div className="divide-y divide-[#F3F4F6] dark:divide-slate-700/60">
        {[1, 2, 3, 4, 5].map((r) => (
          <div key={r} className="py-3.5 grid grid-cols-3 gap-4 items-center">
            <div className="flex items-center gap-2.5">
              <ShimmerBlock className="w-8 h-8 rounded-full shrink-0" />
              <ShimmerBlock className="h-4 w-28" />
            </div>
            <ShimmerBlock className="h-4 w-36" />
            <ShimmerBlock className="h-3.5 w-20 ml-auto" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching UserOverviewView: 7-col Hero Welcome Banner + 5-col Progress Card + Pending Quizzes */
export const StudentOverviewSkeleton: React.FC = () => (
  <div className="flex flex-col gap-6 select-none">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-6 sm:p-7 space-y-4 shadow-xs">
        <ShimmerBlock className="h-4 w-32" />
        <ShimmerBlock className="h-9 w-56 rounded-2xl" />
        <ShimmerBlock className="h-7 w-28 rounded-xl" />
        <div className="flex flex-wrap gap-3 pt-2">
          <ShimmerBlock className="h-10 w-36 rounded-xl" />
          <ShimmerBlock className="h-10 w-32 rounded-xl" />
          <ShimmerBlock className="h-10 w-32 rounded-xl" />
        </div>
      </div>
      <div className="lg:col-span-5 bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-6 space-y-4 shadow-xs">
        <ShimmerBlock className="h-5 w-36" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <ShimmerBlock key={i} className="h-20 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 space-y-4 shadow-xs">
      <ShimmerBlock className="h-5 w-44" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <ShimmerBlock key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching CalculatorsView and TopicsView */
export const CardsGridSkeleton: React.FC<{
  label?: string;
  showUploadBtn?: boolean;
}> = ({ label = "Loading...", showUploadBtn = false }) => (
  <div className="max-w-[1440px] w-full mx-auto space-y-6 select-none">
    {/* Header Banner Skeleton */}
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#166534] dark:bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
            {label}
          </span>
        </div>
        <ShimmerBlock className="h-8 w-64 sm:w-80 rounded-2xl" />
        <ShimmerBlock className="h-3.5 w-52 sm:w-96" />
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {showUploadBtn && <ShimmerBlock className="h-10 w-40 rounded-xl shrink-0" />}
        <ShimmerBlock className="h-10 w-full lg:w-72 rounded-xl" />
      </div>
    </div>

    {/* 4 Equal-Width Category Switcher Buttons */}
    <div className="flex flex-wrap items-center gap-3 bg-white dark:bg-[#161F30] p-2 rounded-2xl border border-[#EAEBED] dark:border-slate-700 shadow-xs">
      {[1, 2, 3, 4].map((i) => (
        <ShimmerBlock key={i} className="flex-1 min-w-[160px] h-11 rounded-xl" />
      ))}
    </div>

    {/* 3-Column Card Grid Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-5 space-y-3.5 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <ShimmerBlock className="h-5 w-24 rounded-md" />
            <ShimmerBlock className="h-8 w-8 rounded-lg" />
          </div>
          <ShimmerBlock className="h-5 w-3/4 rounded-lg" />
          <ShimmerBlock className="h-24 w-full rounded-xl" />
          <div className="space-y-1.5">
            <ShimmerBlock className="h-3 w-full" />
            <ShimmerBlock className="h-3 w-5/6" />
          </div>
          <div className="pt-3 border-t border-gray-100 dark:border-slate-700/60 flex items-center justify-between">
            <ShimmerBlock className="h-3.5 w-24" />
            <ShimmerBlock className="h-8 w-32 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching AdminPublishedQuizzesView (Header Bar + 8-Column Quizzes Table) */
export const PublishedQuizzesSkeleton: React.FC = () => (
  <div className="p-6 sm:p-7 max-w-[1440px] w-full mx-auto pb-20 space-y-6 select-none">
    {/* Header Bar with Search, Topic Filter, Refresh, Create Quiz & Clear All */}
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#161F30] rounded-2xl p-5 border border-[#ECEFF3] dark:border-slate-700 shadow-xs">
      <div className="flex items-center gap-3">
        <ShimmerBlock className="w-11 h-11 rounded-xl shrink-0" />
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <ShimmerBlock className="h-6 w-40 rounded-lg" />
            <ShimmerBlock className="h-5 w-16 rounded-full" />
          </div>
          <ShimmerBlock className="h-3 w-64 sm:w-80" />
        </div>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <ShimmerBlock className="h-8 w-52 rounded-xl" />
        <ShimmerBlock className="h-8 w-32 rounded-xl" />
        <ShimmerBlock className="h-8 w-8 rounded-xl" />
        <ShimmerBlock className="h-8 w-28 rounded-xl" />
        <ShimmerBlock className="h-8 w-24 rounded-xl" />
      </div>
    </div>

    {/* Published Quizzes 8-Column Table Card */}
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-x-auto">
      <div className="min-w-[960px] space-y-3">
        {/* Table Header Row */}
        <div className="grid grid-cols-12 gap-3 pb-3.5 border-b border-[#EAEBED] dark:border-slate-700 items-center">
          <ShimmerBlock className="col-span-1 h-4 w-4 mx-auto rounded" />
          <ShimmerBlock className="col-span-3 h-3.5 w-24" />
          <ShimmerBlock className="col-span-2 h-3.5 w-24" />
          <ShimmerBlock className="col-span-2 h-3.5 w-16" />
          <ShimmerBlock className="col-span-1 h-3.5 w-14 mx-auto" />
          <ShimmerBlock className="col-span-1 h-3.5 w-20" />
          <ShimmerBlock className="col-span-1 h-3.5 w-20 mx-auto" />
          <ShimmerBlock className="col-span-1 h-3.5 w-14 ml-auto" />
        </div>

        {/* Table Body Rows */}
        {[1, 2, 3, 4, 5].map((r) => (
          <div
            key={r}
            className="grid grid-cols-12 gap-3 py-3.5 border-b border-[#F3F4F6] dark:border-slate-700/60 last:border-0 items-center"
          >
            <ShimmerBlock className="col-span-1 h-4 w-4 mx-auto rounded" />
            <div className="col-span-3 space-y-1.5">
              <ShimmerBlock className="h-4 w-4/5" />
              <ShimmerBlock className="h-3 w-1/2" />
            </div>
            <div className="col-span-2 space-y-1.5">
              <ShimmerBlock className="h-6 w-28 rounded-md" />
              <ShimmerBlock className="h-4 w-16 rounded" />
            </div>
            <div className="col-span-2">
              <ShimmerBlock className="h-6 w-24 rounded-md" />
            </div>
            <ShimmerBlock className="col-span-1 h-4 w-8 mx-auto" />
            <ShimmerBlock className="col-span-1 h-4 w-20" />
            <ShimmerBlock className="col-span-1 h-7 w-20 mx-auto rounded-xl" />
            <div className="col-span-1 flex items-center justify-end gap-1.5">
              <ShimmerBlock className="h-7 w-7 rounded-lg" />
              <ShimmerBlock className="h-7 w-7 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching AdminAddQuizView */
export const AddQuizSkeleton: React.FC = () => (
  <div className="p-6 sm:p-8 max-w-[1440px] w-full mx-auto space-y-6 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
      <div className="flex items-center justify-between gap-3.5">
        <div className="flex items-center gap-3.5">
          <ShimmerBlock className="w-12 h-12 rounded-2xl" />
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
              Preparing Quiz Generator...
            </span>
            <ShimmerBlock className="h-7 w-60 rounded-xl" />
          </div>
        </div>
      </div>
      <div className="pt-4 border-t border-gray-100 dark:border-slate-700 flex items-center justify-between">
        <ShimmerBlock className="h-9 w-48 rounded-xl" />
        <ShimmerBlock className="h-9 w-24 rounded-xl" />
      </div>
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-7 space-y-4 shadow-xs">
      <ShimmerBlock className="h-5 w-48" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <ShimmerBlock key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching AdminQuizResultsView & AdminViewStudentsView */
export const TableRosterSkeleton: React.FC<{ label?: string }> = ({ label = "Loading records..." }) => (
  <div className="p-6 sm:p-8 max-w-[1440px] w-full mx-auto space-y-6 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex items-center gap-3.5">
        <ShimmerBlock className="w-11 h-11 rounded-2xl" />
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
            {label}
          </span>
          <ShimmerBlock className="h-7 w-56 sm:w-72 rounded-xl" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ShimmerBlock className="h-9 w-24 rounded-xl" />
        <ShimmerBlock className="h-9 w-32 rounded-xl" />
      </div>
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ShimmerBlock className="h-9 w-64 rounded-xl" />
        <ShimmerBlock className="h-9 w-40 rounded-xl" />
      </div>
      <div className="divide-y divide-gray-100 dark:divide-slate-800">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShimmerBlock className="w-9 h-9 rounded-full" />
              <div className="space-y-1.5">
                <ShimmerBlock className="h-4 w-40" />
                <ShimmerBlock className="h-3 w-28" />
              </div>
            </div>
            <ShimmerBlock className="h-6 w-20 rounded-md hidden sm:block" />
            <ShimmerBlock className="h-6 w-16 rounded-md" />
            <ShimmerBlock className="h-8 w-24 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching AdminAttendanceView: Header + 4 Status Cards (Present/Late/Absent/Excused) + Roster */
export const AttendanceSkeleton: React.FC = () => (
  <div className="p-6 sm:p-8 max-w-[1440px] w-full mx-auto space-y-6 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
          Loading Attendance Roster...
        </span>
        <ShimmerBlock className="h-7 w-60 rounded-xl" />
      </div>
      <div className="flex items-center gap-2">
        <ShimmerBlock className="h-9 w-36 rounded-xl" />
        <ShimmerBlock className="h-9 w-32 rounded-xl" />
      </div>
    </div>

    {/* 4 Status Summary Cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#161F30] p-4 rounded-2xl border border-gray-200/80 dark:border-slate-800 space-y-2 shadow-2xs"
        >
          <div className="flex items-center justify-between">
            <ShimmerBlock className="h-3.5 w-16" />
            <ShimmerBlock className="w-4 h-4 rounded-full" />
          </div>
          <ShimmerBlock className="h-7 w-12 rounded-lg" />
          <ShimmerBlock className="h-3 w-24" />
        </div>
      ))}
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 space-y-3 shadow-xs">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="py-3 flex items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 last:border-0">
          <ShimmerBlock className="h-4 w-8" />
          <ShimmerBlock className="h-4 w-24" />
          <ShimmerBlock className="h-4 w-44" />
          <ShimmerBlock className="h-6 w-20 rounded-md" />
          <ShimmerBlock className="h-8 w-28 rounded-xl" />
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching GradingManagementView: Subject Bar + Period Tabs + Spreadsheet Grid */
export const GradingSheetSkeleton: React.FC = () => (
  <div className="p-6 sm:p-8 max-w-[1440px] w-full mx-auto space-y-5 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
          Loading Grading Sheet...
        </span>
        <ShimmerBlock className="h-7 w-64 rounded-xl" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {[1, 2, 3, 4].map((i) => (
          <ShimmerBlock key={i} className="h-9 w-28 rounded-xl" />
        ))}
      </div>
    </div>

    {/* Period Tabs */}
    <div className="flex flex-wrap gap-2">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <ShimmerBlock key={i} className="h-9 w-24 rounded-xl" />
      ))}
    </div>

    {/* Spreadsheet Table */}
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-5 space-y-2.5 shadow-xs overflow-hidden">
      <div className="grid grid-cols-8 gap-2 pb-3 border-b border-gray-100 dark:border-slate-800">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <ShimmerBlock key={i} className="h-8 rounded-lg" />
        ))}
      </div>
      {[1, 2, 3, 4, 5, 6, 7].map((r) => (
        <div key={r} className="grid grid-cols-8 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((c) => (
            <ShimmerBlock key={c} className="h-8 rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching Student UserQuizzesView */
export const StudentQuizzesSkeleton: React.FC = () => (
  <div className="flex flex-col gap-6 max-w-[1440px] w-full mx-auto pb-24 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-[#1E2D45] rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <ShimmerBlock className="w-11 h-11 rounded-2xl shrink-0" />
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <ShimmerBlock className="h-7 w-56 rounded-xl" />
              <ShimmerBlock className="h-6 w-32 rounded-full" />
            </div>
            <ShimmerBlock className="h-3.5 w-64 sm:w-80" />
          </div>
        </div>
        <ShimmerBlock className="h-7 w-32 rounded-full" />
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-[#1E2D45] space-y-2.5">
        <ShimmerBlock className="h-3 w-28" />
        <ShimmerBlock className="h-9 w-48 rounded-2xl" />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-100 dark:border-[#1E2D45]">
        <ShimmerBlock className="h-7 w-24 rounded-xl" />
        <ShimmerBlock className="h-8 w-full sm:w-64 rounded-xl" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-[#1E2D45] rounded-3xl p-6 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <ShimmerBlock className="h-5 w-20 rounded-full" />
              <ShimmerBlock className="h-5 w-16 rounded-full" />
            </div>
            <ShimmerBlock className="h-3.5 w-16" />
          </div>
          <ShimmerBlock className="h-5 w-3/4 rounded-lg" />
          <div className="flex items-center gap-2 pt-1">
            <ShimmerBlock className="h-5 w-24 rounded-md" />
            <ShimmerBlock className="h-5 w-20 rounded-md" />
          </div>
          <div className="pt-4 border-t border-gray-100 dark:border-[#1E2D45] flex items-center justify-between">
            <ShimmerBlock className="h-4 w-24" />
            <ShimmerBlock className="h-9 w-28 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching Student UserQuizHistoryView */
export const StudentQuizHistorySkeleton: React.FC = () => (
  <div className="flex flex-col gap-6 max-w-[1440px] w-full mx-auto pb-24 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <ShimmerBlock className="w-11 h-11 rounded-2xl shrink-0" />
          <div className="space-y-2">
            <ShimmerBlock className="h-7 w-60 rounded-xl" />
            <ShimmerBlock className="h-3.5 w-72 sm:w-96" />
          </div>
        </div>
        <ShimmerBlock className="h-7 w-36 rounded-full" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-gray-100 dark:border-slate-700/60">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-[#F8F9FA] dark:bg-slate-800/60 p-3 rounded-2xl border border-gray-100 dark:border-slate-700 space-y-2"
          >
            <ShimmerBlock className="h-3 w-20" />
            <ShimmerBlock className="h-6 w-14 rounded-lg" />
          </div>
        ))}
      </div>
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 space-y-3 shadow-xs">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="py-3 flex items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 last:border-0">
          <ShimmerBlock className="h-4 w-44" />
          <ShimmerBlock className="h-5 w-24 rounded-md hidden sm:block" />
          <ShimmerBlock className="h-6 w-16 rounded-md" />
          <ShimmerBlock className="h-8 w-24 rounded-xl" />
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching Student UserProfileView */
export const StudentProfileSkeleton: React.FC = () => (
  <div className="flex flex-col gap-6 w-full max-w-full lg:max-w-7xl mx-auto select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-4 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 pb-6 border-b border-gray-100 dark:border-slate-700/60">
        <ShimmerBlock className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl shrink-0" />
        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <ShimmerBlock className="h-4 w-28" />
            <ShimmerBlock className="h-9 w-36 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ShimmerBlock className="h-11 rounded-xl" />
            <ShimmerBlock className="h-11 rounded-xl" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ShimmerBlock className="h-11 rounded-xl" />
        <ShimmerBlock className="h-11 rounded-xl" />
      </div>
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-6 space-y-4 shadow-xs">
      <ShimmerBlock className="h-6 w-48 rounded-lg" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <ShimmerBlock key={i} className="h-20 rounded-2xl" />
        ))}
      </div>
    </div>
  </div>
);

/** Skeleton matching Student UserAttendanceView */
export const StudentAttendanceSkeleton: React.FC = () => (
  <div className="space-y-6 max-w-7xl mx-auto w-full pb-12 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <ShimmerBlock className="h-7 w-48 rounded-xl" />
            <ShimmerBlock className="h-6 w-24 rounded-md" />
          </div>
          <ShimmerBlock className="h-3.5 w-72" />
        </div>
        <ShimmerBlock className="h-9 w-40 rounded-xl" />
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ShimmerBlock className="w-10 h-10 rounded-xl shrink-0" />
          <div className="space-y-1.5">
            <ShimmerBlock className="h-4 w-44" />
            <ShimmerBlock className="h-3 w-56" />
          </div>
        </div>
        <ShimmerBlock className="h-10 w-36 rounded-xl" />
      </div>
    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#161F30] p-4 rounded-2xl border border-gray-200/80 dark:border-slate-800 space-y-2 shadow-2xs"
        >
          <ShimmerBlock className="h-3.5 w-16" />
          <ShimmerBlock className="h-7 w-12 rounded-lg" />
        </div>
      ))}
    </div>

    <div className="bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-2xl p-6 space-y-3 shadow-xs">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="py-3 flex items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 last:border-0">
          <ShimmerBlock className="h-4 w-28" />
          <ShimmerBlock className="h-5 w-20 rounded-md" />
          <ShimmerBlock className="h-4 w-24" />
        </div>
      ))}
    </div>
  </div>
);

/** Skeleton matching AdminAccountSettingsView */
export const AccountSettingsSkeleton: React.FC = () => (
  <div className="w-full px-4 sm:px-6 py-5 sm:py-7 flex flex-col gap-6 pb-24 select-none">
    <div className="bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-4 sm:p-8 shadow-xs flex flex-col gap-6">
      {/* Top Section: Avatar on Left, Controls + Display Name & Username on Right */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5 lg:gap-7 pb-6 border-b border-gray-100 dark:border-slate-700/60">
        <ShimmerBlock className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl shrink-0" />
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="flex flex-col items-center lg:items-start gap-2">
            <ShimmerBlock className="h-4 w-28" />
            <ShimmerBlock className="h-9 w-36 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <ShimmerBlock className="h-3 w-24" />
              <ShimmerBlock className="h-11 rounded-xl" />
              <ShimmerBlock className="h-2.5 w-48" />
            </div>
            <div className="space-y-1.5">
              <ShimmerBlock className="h-3 w-28" />
              <ShimmerBlock className="h-11 rounded-xl" />
              <ShimmerBlock className="h-2.5 w-48" />
            </div>
          </div>
        </div>
      </div>

      {/* Account Info Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-200/80 dark:border-slate-700/60 rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <ShimmerBlock className="w-9 h-9 rounded-xl shrink-0" />
          <div className="space-y-1.5">
            <ShimmerBlock className="h-2.5 w-20" />
            <ShimmerBlock className="h-4 w-44" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShimmerBlock className="w-9 h-9 rounded-xl shrink-0" />
          <div className="space-y-1.5">
            <ShimmerBlock className="h-2.5 w-20" />
            <ShimmerBlock className="h-4 w-28" />
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="pt-2 space-y-3">
        <div className="space-y-1.5">
          <ShimmerBlock className="h-4 w-32" />
          <ShimmerBlock className="h-3.5 w-64 max-w-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ShimmerBlock className="h-11 rounded-xl" />
          <ShimmerBlock className="h-11 rounded-xl" />
        </div>
      </div>

      {/* Save Button */}
      <div className="pt-2 flex justify-end">
        <ShimmerBlock className="h-10 w-36 rounded-xl" />
      </div>
    </div>
  </div>
);
