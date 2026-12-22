import React, { useState, useMemo, useEffect, useRef, useDeferredValue } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  Layers,
  TrendingUp,
  Zap,
  ArrowLeft,
  ArrowRight,
  Calculator,
  Sparkles,
  CheckCircle2,
  Check,
  Copy,
  Play,
  X,
  FileText,
  Trash2,
  AlertTriangle,
  FolderOpen,
  Download,
  Loader2,
} from "lucide-react";
import { exportTopicToPdf, type TopicPaperSize } from "../../utils/topicPdfExport";
import type { UnifiedTopicItem } from "../../types/dashboard";
import { getLatestUnifiedTopics } from "../../data/unifiedTopicsRegistry";
import TopicContentRenderer from "../TopicContentRenderer";
import {
  getCalculusDefinitionForTopic,
  CalculusCalculator,
} from "../dashboardCalculators";
import { getLinearAlgebraDefinitionForTopic } from "../linearAlgebraCalculators";
import { getTopicFrontpageDataUrl } from "../../utils/topicFrontpageGenerator";
import { AdminPdfTopicUploadModal } from "../admin-dashboard/AdminPdfTopicUploadModal";
import {
  deleteCustomTopic,
  deleteCustomTopicsBySourceFile,
  getUploadedFileGroups,
  clearAllCustomTopics,
} from "../../utils/customTopicsManager";
import { useAuth } from "../../context/AuthContext";

interface TopicsViewProps {
  allTopics?: UnifiedTopicItem[];
  activeTopic: UnifiedTopicItem | null;
  setActiveTopic: (t: UnifiedTopicItem | null) => void;
  topicCategoryFilter: "all" | "linear-algebra" | "calculus-1" | "calculus-2" | "custom" | string;
  setTopicCategoryFilter: (
    cat: "all" | "linear-algebra" | "calculus-1" | "calculus-2" | "custom" | string
  ) => void;
  selectedChapterFilter: string;
  setSelectedChapterFilter: (ch: string) => void;
  topicSearchQuery: string;
  setTopicSearchQuery: (q: string) => void;
  globalSearchQuery?: string;
  isTopicCalculatorOpen: boolean;
  setIsTopicCalculatorOpen: (open: boolean) => void;
  isAdmin?: boolean;
}

export const TopicsView: React.FC<TopicsViewProps> = ({
  allTopics,
  activeTopic,
  setActiveTopic,
  topicCategoryFilter,
  setTopicCategoryFilter,
  selectedChapterFilter,
  setSelectedChapterFilter,
  topicSearchQuery,
  setTopicSearchQuery,
  globalSearchQuery = "",
  isTopicCalculatorOpen,
  setIsTopicCalculatorOpen,
  isAdmin: isAdminProp,
}) => {
  const { isAdmin: authIsAdmin, user } = useAuth();
  const effectiveIsAdmin =
    typeof isAdminProp === "boolean"
      ? isAdminProp
      : Boolean(authIsAdmin || user?.role === "admin");

  const [loadedTopicExample, setLoadedTopicExample] = useState<{
    text: string;
    index: number;
  } | null>(null);
  const [topicCalcKey, setTopicCalcKey] = useState<number>(0);
  const [topicCopiedIdx, setTopicCopiedIdx] = useState<number | null>(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [customRefreshKey, setCustomRefreshKey] = useState(0);

  // Uploaded Files & Delete Confirmation States
  const [fileToDelete, setFileToDelete] = useState<{ sourceFile: string; topicCount: number } | null>(null);
  const [topicToDelete, setTopicToDelete] = useState<UnifiedTopicItem | null>(null);
  const [isClearingAllFiles, setIsClearingAllFiles] = useState(false);
  const [pdfPaperSize, setPdfPaperSize] = useState<TopicPaperSize>("a4");
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [visibleTopicLimit, setVisibleTopicLimit] = useState(24);
  const deferredTopicSearch = useDeferredValue(topicSearchQuery);
  const topicsContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleTopicLimit(24);
  }, [topicCategoryFilter, selectedChapterFilter, deferredTopicSearch, globalSearchQuery]);

  useEffect(() => {
    const mainEl = topicsContainerRef.current?.closest("main");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "auto" });
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [activeTopic?.id]);

  useEffect(() => {
    const handleUpdate = () => {
      setCustomRefreshKey((k) => k + 1);
    };
    window.addEventListener("custom-topics-updated", handleUpdate);
    return () => window.removeEventListener("custom-topics-updated", handleUpdate);
  }, []);

  const topicsList = useMemo(() => {
    if (allTopics && allTopics.length > 0) return allTopics;
    return getLatestUnifiedTopics();
  }, [allTopics, customRefreshKey]);

  const laTopicCount = useMemo(
    () => topicsList.filter((t) => t.category === "linear-algebra").length,
    [topicsList]
  );
  const c1TopicCount = useMemo(
    () => topicsList.filter((t) => t.category === "calculus-1").length,
    [topicsList]
  );
  const c2TopicCount = useMemo(
    () => topicsList.filter((t) => t.category === "calculus-2").length,
    [topicsList]
  );
  const gec4TopicCount = useMemo(
    () => topicsList.filter((t) => t.category === "gec-4").length,
    [topicsList]
  );
  const customTopicCount = useMemo(
    () =>
      topicsList.filter(
        (t) =>
          t.isCustom ||
          (t.category !== "linear-algebra" &&
            t.category !== "calculus-1" &&
            t.category !== "calculus-2" &&
            t.category !== "gec-4")
      ).length,
    [topicsList]
  );

  const uploadedFileGroups = useMemo(() => {
    return getUploadedFileGroups();
  }, [customRefreshKey, topicsList]);

  const filteredTopics = useMemo(() => {
    return topicsList.filter((top) => {
      let matchesCategory = false;
      if (topicCategoryFilter === "all") {
        matchesCategory = true;
      } else if (topicCategoryFilter === "custom") {
        matchesCategory =
          Boolean(top.isCustom) ||
          (top.category !== "linear-algebra" &&
            top.category !== "calculus-1" &&
            top.category !== "calculus-2" &&
            top.category !== "gec-4");
      } else if (topicCategoryFilter.startsWith("file:")) {
        const targetFile = topicCategoryFilter.replace("file:", "").trim().toLowerCase();
        const topFile = (top.sourceFile || "").trim().toLowerCase();
        matchesCategory =
          Boolean(topFile) &&
          (topFile === targetFile || topFile.includes(targetFile) || targetFile.includes(topFile));
      } else {
        const catFilter = topicCategoryFilter.trim().toLowerCase();
        const topCat = (top.category || "").trim().toLowerCase();
        const topFile = (top.sourceFile || "").trim().toLowerCase();
        matchesCategory =
          topCat === catFilter ||
          (Boolean(topFile) &&
            (topFile === catFilter || topFile.includes(catFilter) || catFilter.includes(topFile)));
      }

      const matchesChapter =
        selectedChapterFilter === "all" || top.chapter === selectedChapterFilter;

      const query = (deferredTopicSearch || globalSearchQuery).toLowerCase().trim();
      if (!query) return matchesCategory && matchesChapter;

      return (
        matchesCategory &&
        matchesChapter &&
        (top.title.toLowerCase().includes(query) ||
          top.chapter.toLowerCase().includes(query) ||
          top.summary.toLowerCase().includes(query) ||
          top.details.toLowerCase().includes(query) ||
          top.categoryLabel.toLowerCase().includes(query))
      );
    });
  }, [
    topicsList,
    topicCategoryFilter,
    selectedChapterFilter,
    deferredTopicSearch,
    globalSearchQuery,
  ]);

  const visibleTopics = useMemo(
    () => filteredTopics.slice(0, visibleTopicLimit),
    [filteredTopics, visibleTopicLimit]
  );

  return (
    <div ref={topicsContainerRef} className="flex flex-col gap-6">
      {activeTopic ? (
        /* Topic Details Reader View */
        <div
          className={`flex flex-col gap-4 transition-[padding] duration-300 ease-in-out ${
            isTopicCalculatorOpen ? "pr-6 lg:pr-[30rem] xl:pr-[34rem]" : ""
          }`}
        >
          <div className="flex items-center justify-between bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTopic(null)}
                className="p-2 rounded-xl bg-[#F8F9FA] dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 transition flex items-center gap-1 text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {selectedChapterFilter !== "all"
                    ? "Back to Chapters"
                    : "Back to Topics"}
                </span>
              </button>
              <div className="h-6 w-[1px] bg-gray-200 dark:bg-slate-700 hidden sm:block" />
              <div>
                <h2 className="text-base font-bold text-[#1F242D] dark:text-slate-100">
                  {activeTopic.title}
                </h2>
                <span className="text-xs font-medium text-[#166534] dark:text-emerald-400">
                  {activeTopic.chapter} • {activeTopic.categoryLabel}
                </span>
              </div>
            </div>

            {/* Download PDF (A4, Short, Long) + Interactive Calculator Button inside banner */}
            <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
              <div className="flex items-center gap-1.5 bg-[#F9FAFB] dark:bg-slate-800 border border-[#E2E4E8] dark:border-slate-700 rounded-xl p-1">
                <select
                  value={pdfPaperSize}
                  onChange={(e) => setPdfPaperSize(e.target.value as TopicPaperSize)}
                  aria-label="PDF Paper Size"
                  className="bg-transparent text-xs font-bold text-gray-700 dark:text-slate-200 px-2 py-1 focus:outline-none cursor-pointer"
                >
                  <option value="a4" className="bg-white dark:bg-slate-800">A4</option>
                  <option value="short" className="bg-white dark:bg-slate-800">Short (8.5×11)</option>
                  <option value="long" className="bg-white dark:bg-slate-800">Long (8.5×13)</option>
                </select>
                <button
                  type="button"
                  disabled={isExportingPdf}
                  onClick={async () => {
                    if (!activeTopic) return;
                    setIsExportingPdf(true);
                    try {
                      await exportTopicToPdf(activeTopic, pdfPaperSize);
                    } finally {
                      setIsExportingPdf(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#800018] hover:bg-[#660013] text-white text-xs font-bold shadow-xs transition cursor-pointer disabled:opacity-60"
                  title="Download this topic as PDF with tables, graphs, and page numbers"
                >
                  {isExportingPdf ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>{isExportingPdf ? "Exporting..." : "Download PDF"}</span>
                </button>
              </div>

            {!isTopicCalculatorOpen &&
              (() => {
                const isLinear = activeTopic.category === "linear-algebra";
                const calcDef = isLinear
                  ? getLinearAlgebraDefinitionForTopic(activeTopic)
                  : getCalculusDefinitionForTopic(activeTopic);
                return (
                  <div className="relative group/topcalc flex items-center shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsTopicCalculatorOpen(true)}
                      className="relative flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white font-bold text-xs shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer active:scale-95 group/btn"
                      aria-label={calcDef.name}
                    >
                      <div className="w-5 h-5 rounded-lg bg-white/20 flex items-center justify-center shrink-0 group-hover/btn:rotate-12 transition-transform">
                        <Calculator className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="hidden sm:inline-block max-w-0 group-hover/topcalc:max-w-xs overflow-hidden whitespace-nowrap transition-all duration-300 ease-out opacity-0 group-hover/topcalc:opacity-100 text-white font-semibold pr-1">
                        {calcDef.name}
                      </span>
                      <span className="sm:hidden font-semibold">Calculator</span>
                    </button>

                    {/* Hover Tooltip Popup for Desktop */}
                    <div className="absolute right-0 top-full mt-2 hidden sm:group-hover/topcalc:flex flex-col items-end z-50 pointer-events-none animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="bg-[#1F242D] text-white text-[11px] font-medium py-1.5 px-3 rounded-lg shadow-lg border border-white/10 whitespace-nowrap flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-[#4ADE80]" />
                        <span>
                          Launch <strong>{calcDef.name}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Reader Content Area */}
          <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#166534] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 px-3 py-1 rounded-full">
                Curriculum Topic Guide
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1F242D] dark:text-slate-100 mt-2">
                {activeTopic.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#4B5565] dark:text-slate-400 mt-1.5 leading-relaxed text-justify">
                {activeTopic.summary}
              </p>
            </div>

            <div className="border-t border-gray-100 dark:border-slate-700/60 pt-6">
              <div className="text-sm text-gray-700 dark:text-slate-300 leading-loose bg-white dark:bg-transparent p-2">
                <TopicContentRenderer
                  content={activeTopic.details}
                  image={activeTopic.image}
                  title={activeTopic.title}
                  category={activeTopic.categoryLabel}
                />
              </div>
            </div>

            {/* Step-by-Step Practice Problems */}
            {activeTopic.examples && activeTopic.examples.length > 0 && (
              <div className="pt-4 border-t border-gray-100 dark:border-slate-700/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#1F242D] dark:text-slate-100 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#166534] dark:text-emerald-400" />
                      <span>
                        Step-by-Step Practice Problems ({activeTopic.examples.length})
                      </span>
                    </h3>
                    {activeTopic.category === "linear-algebra" &&
                      (() => {
                        const laCalc =
                          getLinearAlgebraDefinitionForTopic(activeTopic);
                        return (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[#FFF0F2] dark:bg-emerald-950/50 text-[#166534] dark:text-emerald-300 border border-[#F8D7DA] dark:border-emerald-800/40 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#166534] dark:text-emerald-400" />
                            <span>Linked Solver: {laCalc.name}</span>
                          </span>
                        );
                      })()}
                  </div>
                  <span className="text-xs text-[#6B7280] dark:text-slate-400">
                    Click &ldquo;Try to Solve&rdquo; to open calculator
                  </span>
                </div>

                <div className="space-y-3">
                  {activeTopic.examples.map((ex, idx) => {
                    const rawExText =
                      typeof ex === "string"
                        ? ex
                        : (ex as any).question || JSON.stringify(ex);
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 hover:border-[#166534]/40 dark:hover:border-emerald-500/40 transition shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 w-full">
                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#166534] dark:text-emerald-400 bg-[#F0FDF4] dark:bg-emerald-950/40 border border-[#bbf7d0] dark:border-emerald-800/40 rounded-md shrink-0 mt-0.5">
                            Problem {idx + 1}
                          </span>
                          <div className="text-xs sm:text-sm text-[#1F242D] dark:text-slate-200 leading-relaxed flex-1">
                            <TopicContentRenderer content={rawExText} />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(rawExText);
                              setTopicCopiedIdx(idx);
                              setTimeout(() => setTopicCopiedIdx(null), 2000);
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-xs text-gray-600 dark:text-slate-300 font-semibold transition cursor-pointer flex items-center gap-1"
                            title="Copy text"
                          >
                            {topicCopiedIdx === idx ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span className="text-emerald-600 dark:text-emerald-400 text-[11px]">
                                  Copied
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="text-[11px]">Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(rawExText);
                              setLoadedTopicExample({
                                text: rawExText,
                                index: idx,
                              });
                              setTopicCalcKey((prev) => prev + 1);
                              setIsTopicCalculatorOpen(true);
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold shadow-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Try to Solve</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Slide-out Calculator Drawer from Right */}
          <AnimatePresence>
            {isTopicCalculatorOpen &&
              activeTopic &&
              (() => {
                const isLinear = activeTopic.category === "linear-algebra";
                const calcDef = isLinear
                  ? getLinearAlgebraDefinitionForTopic(activeTopic)
                  : getCalculusDefinitionForTopic(activeTopic);
                return (
                  <div className="fixed inset-y-0 right-0 z-50 overflow-hidden flex justify-end w-full sm:w-auto pointer-events-none">
                    <motion.div
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }}
                      transition={{
                        type: "spring",
                        damping: 28,
                        stiffness: 280,
                      }}
                      className="relative w-full sm:w-[28rem] lg:w-[32rem] bg-[#F8F9FA] dark:bg-[#111827] h-full shadow-2xl z-10 flex flex-col overflow-hidden border-l border-[#EAEBED] dark:border-slate-800 pointer-events-auto"
                    >
                      <div className="bg-white dark:bg-[#161F30] border-b border-[#EAEBED] dark:border-slate-700 px-6 py-4 flex items-center justify-between shadow-xs shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#166534] text-white flex items-center justify-center shadow-xs">
                            <Calculator className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base sm:text-lg font-black text-[#1F242D] dark:text-slate-100">
                                {calcDef.name}
                              </h3>
                              <span className="text-[10px] font-bold text-[#166534] dark:text-emerald-400 bg-[#F0FDF4] dark:bg-emerald-950/40 border border-[#bbf7d0] dark:border-emerald-800/40 px-2 py-0.5 rounded-md">
                                {calcDef.badge}
                              </span>
                            </div>
                            <p className="text-xs text-[#6B7280] dark:text-slate-400 flex items-center gap-1.5 flex-wrap">
                              <span>{activeTopic.title}</span>
                              <span>→</span>
                              <span className="font-semibold text-[#166534] dark:text-emerald-400">
                                {calcDef.name}
                              </span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsTopicCalculatorOpen(false)}
                          className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold"
                        >
                          <X className="w-4 h-4" />
                          <span className="hidden sm:inline">Close</span>
                        </button>
                      </div>

                      {loadedTopicExample && (
                        <div className="bg-[#FFF0F2] dark:bg-emerald-950/50 border-b border-[#F8D7DA] dark:border-emerald-800/40 px-6 py-3 flex items-center justify-between text-xs text-[#166534] dark:text-emerald-300 shrink-0">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-[#166534] dark:text-emerald-400 shrink-0" />
                            <span>
                              <strong>
                                Loaded Problem #{loadedTopicExample.index + 1}:
                              </strong>{" "}
                              &ldquo;{loadedTopicExample.text}&rdquo; (Copied to clipboard)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setLoadedTopicExample(null)}
                            className="p-1 hover:bg-[#F8D7DA] dark:hover:bg-slate-700 rounded-md transition text-[#166534] dark:text-emerald-300 cursor-pointer"
                            title="Clear problem"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                        <div className="bg-white dark:bg-[#161F30] rounded-2xl border border-[#EAEBED] dark:border-slate-700 p-4 sm:p-6 shadow-xs">
                          {isLinear ? (
                            <div>{(calcDef as any).component}</div>
                          ) : (
                            <CalculusCalculator
                              key={`${(calcDef as any).id}-${topicCalcKey}`}
                              definition={
                                loadedTopicExample
                                  ? ({
                                      ...calcDef,
                                      example: loadedTopicExample.text,
                                    } as any)
                                  : (calcDef as any)
                              }
                            />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })()}
          </AnimatePresence>
        </div>
      ) : (
        /* Topics List & Category/Chapter Filter */
        <div className="flex flex-col gap-6">
          {/* Header Banner for Topics Hub */}
          <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-slate-100 tracking-tight">
                Curriculum Topics &amp; Modules
              </h2>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                Explore comprehensive curriculum modules for Calculus 1, Calculus 2, Linear Algebra, GEC 4, and custom uploaded courses.
              </p>
            </div>

            {/* Actions: Upload PDF & Topic Search Box */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              {effectiveIsAdmin && (
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-b from-[#15803d] via-[#166534] to-[#14532d] hover:from-[#166534] hover:to-[#052e16] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-95 border border-white/10 shrink-0"
                >
                  <FileText className="w-4 h-4 text-emerald-300" />
                  <span>Upload Math PDF</span>
                </button>
              )}

              <div className="w-full sm:w-72 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA1B0] pointer-events-none" />
                <input
                  type="text"
                  value={topicSearchQuery}
                  onChange={(e) => setTopicSearchQuery(e.target.value)}
                  placeholder="Search all topics & lessons..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F9FAFB] dark:bg-slate-800 border border-[#E2E4E8] dark:border-slate-700 text-[#111827] dark:text-slate-100 placeholder:text-[#9AA1B0] dark:placeholder:text-slate-500 rounded-xl text-sm focus:outline-none focus:border-[#166534] focus:ring-1 focus:ring-[#166534]"
                />
              </div>
            </div>
          </div>

          {/* Category Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 bg-white dark:bg-[#161F30] p-2 rounded-2xl border border-[#EAEBED] dark:border-slate-700 shadow-xs">
            <button
              type="button"
              onClick={() => {
                setTopicCategoryFilter("linear-algebra");
                setSelectedChapterFilter("all");
              }}
              className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                topicCategoryFilter === "linear-algebra"
                  ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25"
                  : "text-[#4B5565] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-slate-700 hover:text-[#111827] dark:hover:text-slate-100"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Linear Algebra</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  topicCategoryFilter === "linear-algebra"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300"
                }`}
              >
                {laTopicCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTopicCategoryFilter("calculus-1");
                setSelectedChapterFilter("all");
              }}
              className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                topicCategoryFilter === "calculus-1"
                  ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25"
                  : "text-[#4B5565] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-slate-700 hover:text-[#111827] dark:hover:text-slate-100"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Calculus 1</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  topicCategoryFilter === "calculus-1"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300"
                }`}
              >
                {c1TopicCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTopicCategoryFilter("calculus-2");
                setSelectedChapterFilter("all");
              }}
              className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                topicCategoryFilter === "calculus-2"
                  ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25"
                  : "text-[#4B5565] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-slate-700 hover:text-[#111827] dark:hover:text-slate-100"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Calculus 2</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  topicCategoryFilter === "calculus-2"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300"
                }`}
              >
                {c2TopicCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTopicCategoryFilter("gec-4");
                setSelectedChapterFilter("all");
              }}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                topicCategoryFilter === "gec-4"
                  ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25"
                  : "text-[#4B5565] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-slate-700 hover:text-[#111827] dark:hover:text-slate-100"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>GEC 4</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  topicCategoryFilter === "gec-4"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300"
                }`}
              >
                {gec4TopicCount}
              </span>
            </button>

            {/* Uploaded File Tabs: Only appear if files have actually been imported with valid topics */}
            {uploadedFileGroups.filter((g) => g.topicCount > 0 && Boolean(g.sourceFile)).length > 0 &&
              uploadedFileGroups
                .filter((fileGroup) => fileGroup.topicCount > 0 && Boolean(fileGroup.sourceFile))
                .map((fileGroup) => {
                const isSelected =
                  topicCategoryFilter === `file:${fileGroup.sourceFile}` ||
                  topicCategoryFilter === fileGroup.sourceFile;
                const cleanName = fileGroup.sourceFile.replace(/\.(pdf|txt|md)$/i, "");

                return (
                  <button
                    key={`tab-${fileGroup.sourceFile}`}
                    type="button"
                    onClick={() => {
                      setTopicCategoryFilter(`file:${fileGroup.sourceFile}`);
                      setSelectedChapterFilter("all");
                    }}
                    className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25"
                        : "text-[#4B5565] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-slate-700 hover:text-[#111827] dark:hover:text-slate-100"
                    }`}
                    title={fileGroup.sourceFile}
                  >
                    <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate max-w-[160px]">{cleanName}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                      }`}
                    >
                      {fileGroup.topicCount}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Uploaded PDF Files Management Section (shown when custom tab, file tab, or All Topics is active) */}
          {(topicCategoryFilter === "custom" || topicCategoryFilter.startsWith("file:") || (topicCategoryFilter === "all" && uploadedFileGroups.length > 0 && selectedChapterFilter === "all")) && (
            <div className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-5 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800 gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#166534] dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <FolderOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
                      <span>Uploaded Math PDF Documents</span>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {uploadedFileGroups.length} {uploadedFileGroups.length === 1 ? "File" : "Files"}
                      </span>
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-slate-400">
                      {effectiveIsAdmin
                        ? "Manage uploaded PDF documents or remove imported files and their generated topics."
                        : "Browse uploaded PDF documents and their generated curriculum topics."}
                    </p>
                  </div>
                </div>

                {effectiveIsAdmin && uploadedFileGroups.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsClearingAllFiles(true)}
                    className="self-start sm:self-center px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove All Uploaded Files</span>
                  </button>
                )}
              </div>

              {uploadedFileGroups.length === 0 ? (
                <div className="py-6 text-center text-xs text-gray-400 dark:text-slate-500 flex flex-col items-center justify-center gap-2">
                  <FileText className="w-8 h-8 opacity-40 text-[#166534]" />
                  <span>{effectiveIsAdmin ? "No custom PDF files currently uploaded. Click \u201cUpload Math PDF\u201d to add new curriculum topics." : "No custom curriculum topics have been added yet. Contact your instructor to upload course materials."}</span>
                </div>
              ) : (
                <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {uploadedFileGroups.map((fileGroup, fIdx) => (
                    <div
                      key={`file-${fIdx}`}
                      className="p-3.5 rounded-xl border border-gray-200/90 dark:border-slate-700 bg-gray-50/70 dark:bg-slate-800/40 flex items-start justify-between gap-3 hover:border-emerald-400 dark:hover:border-emerald-600/60 transition group/file"
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100/70 dark:bg-emerald-950/70 text-[#166534] dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-gray-900 dark:text-slate-100 truncate" title={fileGroup.sourceFile}>
                            {fileGroup.sourceFile}
                          </p>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-300/60 dark:border-emerald-800/60">
                              {fileGroup.topicCount} {fileGroup.topicCount === 1 ? "Topic" : "Topics"}
                            </span>
                            <span className="text-[10px] text-gray-400 dark:text-slate-400 font-medium">
                              {fileGroup.categoryLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      {effectiveIsAdmin && (
                        <button
                          type="button"
                          onClick={() =>
                            setFileToDelete({
                              sourceFile: fileGroup.sourceFile,
                              topicCount: fileGroup.topicCount,
                            })
                          }
                          className="px-2 py-1.5 rounded-lg text-red-600 hover:text-white hover:bg-red-600 dark:text-red-400 dark:hover:text-white dark:hover:bg-red-700 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer shrink-0 shadow-2xs"
                          title={`Remove ${fileGroup.sourceFile}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Active Chapter Filter Alert & Back Button */}
          {selectedChapterFilter !== "all" && (
            <div className="flex items-center justify-between bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl px-5 py-3 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#6B7280] dark:text-slate-400">
                  Filtered by Chapter:
                </span>
                <span className="text-xs font-bold text-[#166534] dark:text-emerald-400 bg-green-50 dark:bg-emerald-950/40 border border-green-100 dark:border-emerald-800/40 px-2.5 py-0.5 rounded-md">
                  {selectedChapterFilter}
                </span>
              </div>
              <button
                onClick={() => setSelectedChapterFilter("all")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534] dark:text-emerald-400 hover:bg-green-50 dark:hover:bg-slate-800 px-3 py-1.5 rounded-xl transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Chapters</span>
              </button>
            </div>
          )}

          {/* Topics Cards Grid or Empty State */}
          {filteredTopics.length === 0 ? (
            <div className="py-16 text-center bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center space-y-3 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-[#166534] dark:text-emerald-400 flex items-center justify-center">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-slate-100">
                {topicCategoryFilter === "custom" || topicCategoryFilter.startsWith("file:")
                  ? "No PDF Topics Found"
                  : "No Curriculum Topics Found"}
              </h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 max-w-md">
                {topicCategoryFilter === "custom" || topicCategoryFilter.startsWith("file:")
                  ? effectiveIsAdmin
                    ? 'No math topics have been uploaded from PDF yet. Click "Upload Math PDF" above to import topics from your syllabus or textbook.'
                    : "No uploaded course topics are available right now. Please check back later."
                  : "Try adjusting your search query or switching category filters."}
              </p>
              {effectiveIsAdmin && (topicCategoryFilter === "custom" || topicCategoryFilter.startsWith("file:")) && (
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#166534] hover:bg-[#14532d] text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-emerald-300" />
                  <span>Upload Math PDF Now</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleTopics.map((top) => (
                <div
                  key={top.id}
                  className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-slate-700 rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#166534]/40 hover:shadow-md transition-all duration-200 group"
                >
                  <div>
                    {/* Header with chapter badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedChapterFilter(top.chapter);
                        }}
                        title="Click to filter by this chapter"
                        className="text-[0.68rem] font-bold text-[#166534] dark:text-emerald-400 bg-green-50 dark:bg-emerald-950/40 border border-green-100 dark:border-emerald-800/40 px-2.5 py-0.5 rounded-md truncate max-w-[200px] cursor-pointer hover:bg-[#166534] hover:text-white transition-colors"
                      >
                        {top.chapter}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {effectiveIsAdmin &&
                          top.isCustom &&
                          topicCategoryFilter !== "linear-algebra" &&
                          topicCategoryFilter !== "calculus-1" &&
                          topicCategoryFilter !== "calculus-2" && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTopicToDelete(top);
                            }}
                            title="Delete imported topic"
                            className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <div className="w-8 h-8 rounded-lg bg-[#F8F9FA] dark:bg-slate-800 flex items-center justify-center text-[#4B5563] dark:text-slate-400 group-hover:bg-[#166534] group-hover:text-white transition-colors shrink-0">
                          <BookOpen className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Topic Image Thumbnail */}
                    {top.image && (
                      <div className="w-full h-36 rounded-xl overflow-hidden mb-3 bg-gray-50 dark:bg-slate-800">
                        <img
                          src={top.image}
                          alt={top.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="text-base font-bold text-[#111827] dark:text-slate-100 group-hover:text-[#166534] dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {top.title}
                    </h3>

                    {/* Topic Frontpage Preview (Maroon & White with Black Text) */}
                    <div className="my-2.5 p-1 bg-white border border-[#800000]/30 rounded-xl overflow-hidden">
                      <img
                        src={getTopicFrontpageDataUrl(top)}
                        alt={`${top.title} frontpage`}
                        className="w-full h-auto max-h-[120px] object-contain bg-white rounded-lg"
                      />
                    </div>

                    {/* Summary */}
                    <p className="text-xs text-[#6B7280] dark:text-slate-400 leading-relaxed mt-2 line-clamp-3">
                      {top.summary}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3.5 border-t border-[#F3F4F6] dark:border-slate-700/60 flex items-center justify-between">
                    <span className="text-[0.72rem] font-semibold text-[#9CA3AF] dark:text-slate-400">
                      {top.examples.length > 0
                        ? `${top.examples.length} Example${
                            top.examples.length > 1 ? "s" : ""
                          }`
                        : "Theory & Practice"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTopic(top)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#166534] hover:bg-[#14532d] text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer active:scale-95 group/btn"
                    >
                      <span>Explore Topic</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {filteredTopics.length > visibleTopics.length && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
                Showing {visibleTopics.length} of {filteredTopics.length} topics
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVisibleTopicLimit((c) => c + 24)}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Load 24 More
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleTopicLimit(filteredTopics.length)}
                  className="px-4 py-2 rounded-xl bg-[#166534] text-white text-xs font-bold hover:bg-[#14532d] cursor-pointer"
                >
                  Show All ({filteredTopics.length})
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PDF Topic Upload & Extraction Modal */}
      {effectiveIsAdmin && (
        <AdminPdfTopicUploadModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          onSuccess={(newTopics) => {
            setCustomRefreshKey((k) => k + 1);
            setSelectedChapterFilter("all");
            // Set to "all" so all topics including the new uploaded topics are immediately visible in the grid
            setTopicCategoryFilter("all");
          }}
        />
      )}

      {/* Confirmation Modal: Remove Single Uploaded File */}
      <AnimatePresence>
        {fileToDelete && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white dark:bg-[#161F30] rounded-2xl p-6 shadow-2xl border border-gray-100 dark:border-slate-700 max-w-md w-full relative space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto shadow-xs">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                  Remove Uploaded File?
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Are you sure you want to remove{" "}
                  <strong className="text-gray-900 dark:text-slate-200">
                    &ldquo;{fileToDelete.sourceFile}&rdquo;
                  </strong>
                  ? This will permanently delete all{" "}
                  <strong className="text-red-600 dark:text-red-400">
                    {fileToDelete.topicCount} topics
                  </strong>{" "}
                  generated from this PDF.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setFileToDelete(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomTopicsBySourceFile(fileToDelete.sourceFile);
                    setFileToDelete(null);
                    setCustomRefreshKey((k) => k + 1);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  Confirm Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal: Remove Single Topic */}
      <AnimatePresence>
        {topicToDelete && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white dark:bg-[#161F30] rounded-2xl p-6 shadow-2xl border border-gray-100 dark:border-slate-700 max-w-md w-full relative space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto shadow-xs">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                  Delete Imported Topic?
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Are you sure you want to delete{" "}
                  <strong className="text-gray-900 dark:text-slate-200">
                    &ldquo;{topicToDelete.title}&rdquo;
                  </strong>{" "}
                  from the curriculum? This action cannot be undone.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTopicToDelete(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomTopic(topicToDelete.id);
                    setTopicToDelete(null);
                    setCustomRefreshKey((k) => k + 1);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  Delete Topic
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal: Clear All Uploaded Files */}
      <AnimatePresence>
        {isClearingAllFiles && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white dark:bg-[#161F30] rounded-2xl p-6 shadow-2xl border border-gray-100 dark:border-slate-700 max-w-md w-full relative space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto shadow-xs">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                  Remove All Uploaded Files?
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Are you sure you want to remove all custom uploaded PDF documents and clear all imported topics from the curriculum?
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsClearingAllFiles(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearAllCustomTopics();
                    setIsClearingAllFiles(false);
                    setCustomRefreshKey((k) => k + 1);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  Remove All Files
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TopicsView;
