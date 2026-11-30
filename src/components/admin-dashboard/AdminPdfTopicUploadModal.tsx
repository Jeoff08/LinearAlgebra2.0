// filename: src/components/admin-dashboard/AdminPdfTopicUploadModal.tsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  BookOpen,
  Layers,
  ChevronDown,
  ChevronUp,
  Trash2,
  Plus,
  Eye,
  EyeOff,
  Check,
  FileCheck,
  RefreshCw,
} from "lucide-react";
import type { UnifiedTopicItem } from "../../types/dashboard";
import { extractTextFromPdf } from "../../utils/pdfTopicExtractor";
import { parsePdfTextIntoTopics } from "../../utils/pdfTopicParser";
import { saveCustomTopics } from "../../utils/customTopicsManager";
import TopicContentRenderer from "../TopicContentRenderer";

interface AdminPdfTopicUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (newTopics: UnifiedTopicItem[]) => void;
}

export const AdminPdfTopicUploadModal: React.FC<AdminPdfTopicUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<"upload" | "parsing" | "review">("upload");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [parseProgress, setParseProgress] = useState(0);
  const [parseStatusText, setParseStatusText] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Settings
  const [categoryChoice, setCategoryChoice] = useState<
    "auto" | "linear-algebra" | "calculus-1" | "calculus-2" | "custom"
  >("auto");
  const [customCategoryName, setCustomCategoryName] = useState("");
  const [chapterPrefix, setChapterPrefix] = useState<"Chapter" | "Module" | "Unit" | "Lesson">("Chapter");

  // Extracted Topics
  const [extractedTopics, setExtractedTopics] = useState<UnifiedTopicItem[]>([]);
  const [previewingTopicIndex, setPreviewingTopicIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileSelected(file);
    }
  };

  const handleFileSelected = (file: File) => {
    setErrorMsg(null);
    if (!file.name.match(/\.(pdf|txt|md)$/i) && !file.type.includes("pdf")) {
      setErrorMsg("Please upload a valid PDF document (.pdf) or syllabus text file (.txt, .md).");
      return;
    }
    setSelectedFile(file);
  };

  const handleStartParsing = async () => {
    if (!selectedFile) return;

    setStep("parsing");
    setParseProgress(10);
    setParseStatusText("Reading document structure & pages...");
    setErrorMsg(null);

    try {
      const docResult = await extractTextFromPdf(selectedFile, (pct, curr, total) => {
        setParseProgress(Math.min(90, Math.round(10 + pct * 0.75)));
        setParseStatusText(`Extracting page ${curr} of ${total}...`);
      });

      if (!docResult.fullText || docResult.fullText.trim().length < 40) {
        throw new Error(
          "The uploaded PDF does not contain extractable text (it may be a scanned image-only PDF). Please provide a PDF with selectable text or notes."
        );
      }

      setParseProgress(95);
      setParseStatusText("Analyzing curriculum, separating topics & formatting layout...");

      const options = {
        categoryHint: categoryChoice === "auto" ? undefined : categoryChoice,
        customCategoryLabel:
          categoryChoice === "custom" && customCategoryName.trim()
            ? customCategoryName.trim()
            : undefined,
        defaultChapterPrefix: chapterPrefix,
      };

      const parsedTopics = parsePdfTextIntoTopics(docResult.fullText, selectedFile.name, options);

      if (parsedTopics.length === 0) {
        throw new Error("Unable to identify clear topic boundaries. Please check document contents.");
      }

      setExtractedTopics(parsedTopics);
      setParseProgress(100);
      setStep("review");
    } catch (err: any) {
      console.error("PDF Parsing error:", err);
      setErrorMsg(err.message || "Failed to process PDF file. Please try again.");
      setStep("upload");
    }
  };

  const handleTopicTitleChange = (index: number, newTitle: string) => {
    setExtractedTopics((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        title: newTitle,
        chapter: `${chapterPrefix} ${updated[index].chapterNumber || index + 1}: ${newTitle}`,
      };
      return updated;
    });
  };

  const handleTopicSummaryChange = (index: number, newSummary: string) => {
    setExtractedTopics((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        summary: newSummary,
      };
      return updated;
    });
  };

  const handleRemoveTopic = (index: number) => {
    setExtractedTopics((prev) => prev.filter((_, i) => i !== index));
    if (previewingTopicIndex === index) {
      setPreviewingTopicIndex(null);
    }
  };

  const handleConfirmAndSave = () => {
    if (extractedTopics.length === 0) return;

    setIsSaving(true);
    saveCustomTopics(extractedTopics);

    setTimeout(() => {
      setIsSaving(false);
      if (onSuccess) {
        onSuccess(extractedTopics);
      }
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="bg-white dark:bg-[#161F30] rounded-3xl p-6 sm:p-7 shadow-2xl border border-gray-100 dark:border-slate-700 max-w-4xl w-full relative max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#166534] to-[#14532d] text-white flex items-center justify-center shrink-0 shadow-md">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
                <span>Upload Math PDF to Generate Topics</span>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                  Curriculum Engine
                </span>
              </h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                Automatically extracts, separates, and formats topics matching Calculus 1, 2 &amp; Linear Algebra standards.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 py-4 pr-1 scrollbar-thin">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: UPLOAD & CONFIGURATION */}
          {step === "upload" && (
            <div className="space-y-5">
              {/* Drag and Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleFileDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
                  isDragging
                    ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 scale-[1.01]"
                    : selectedFile
                    ? "border-emerald-400 bg-emerald-50/20 dark:bg-emerald-950/10"
                    : "border-gray-300 dark:border-slate-700 hover:border-emerald-400 dark:hover:border-emerald-500 bg-gray-50/60 dark:bg-slate-800/40"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.md"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileSelected(e.target.files[0]);
                    }
                  }}
                />

                <div className="w-14 h-14 rounded-2xl bg-emerald-100/80 dark:bg-emerald-950/60 text-[#166534] dark:text-emerald-400 flex items-center justify-center mb-3 shadow-sm">
                  {selectedFile ? (
                    <FileCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <UploadCloud className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                  )}
                </div>

                {selectedFile ? (
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900 dark:text-slate-100">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready to process
                    </p>
                    <div className="pt-2 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = "";
                        }}
                        className="px-3 py-1 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-950/50 dark:hover:bg-red-900/50 text-red-600 dark:text-red-300 text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 border border-red-200 dark:border-red-800/60"
                        title="Remove selected file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove File</span>
                      </button>
                      <span className="text-[11px] text-gray-400">or click to choose another</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900 dark:text-slate-100">
                      Drop math syllabus or textbook PDF here, or{" "}
                      <span className="text-[#166534] dark:text-emerald-400 underline">browse files</span>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-slate-400">
                      Supports PDF documents (.pdf), lecture syllabi, and formatted text (.txt, .md)
                    </p>
                  </div>
                )}
              </div>

              {/* Parsing Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50/70 dark:bg-slate-800/40 p-4 rounded-2xl border border-gray-100 dark:border-slate-700/60">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    Target Subject Category
                  </label>
                  <select
                    value={categoryChoice}
                    onChange={(e) => setCategoryChoice(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="auto">⚡ Auto-Detect from Content</option>
                    <option value="linear-algebra">Linear Algebra (MATH 103)</option>
                    <option value="calculus-1">Calculus 1 (MATH 101)</option>
                    <option value="calculus-2">Calculus 2 (MATH 102)</option>
                    <option value="custom">New Custom Course / Subject</option>
                  </select>

                  {categoryChoice === "custom" && (
                    <input
                      type="text"
                      placeholder="e.g., Differential Equations"
                      value={customCategoryName}
                      onChange={(e) => setCustomCategoryName(e.target.value)}
                      className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 font-medium"
                    />
                  )}
                </div>

                {/* Chapter Prefix */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    Chapter / Unit Prefix
                  </label>
                  <select
                    value={chapterPrefix}
                    onChange={(e) => setChapterPrefix(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Chapter">Chapter (Chapter 1, Chapter 2...)</option>
                    <option value="Module">Module (Module 1, Module 2...)</option>
                    <option value="Unit">Unit (Unit 1, Unit 2...)</option>
                    <option value="Lesson">Lesson (Lesson 1, Lesson 2...)</option>
                  </select>
                </div>
              </div>

              {/* Informational Callout */}
              <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-xl p-3.5 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  <span className="font-bold">Automatic Topic Separation:</span> The system scans for chapter numbers,
                  lesson headers, formulas, definitions, and worked examples in the PDF. Each detected topic will be
                  formatted with the official institutional layout, step-by-step problem sets, and interactive presentation mode.
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PARSING PROGRESS */}
          {step === "parsing" && (
            <div className="py-12 px-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-emerald-100 dark:border-emerald-950 border-t-emerald-600 animate-spin flex items-center justify-center" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>

              <div className="space-y-1.5 max-w-md">
                <h4 className="text-base font-bold text-gray-900 dark:text-slate-100">
                  Processing PDF &amp; Generating Topics
                </h4>
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  {parseStatusText}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-md bg-gray-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-[#166534] dark:bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${parseProgress}%` }}
                />
              </div>
              <span className="text-xs font-bold text-gray-600 dark:text-slate-300">
                {parseProgress}%
              </span>
            </div>
          )}

          {/* STEP 3: REVIEW & SEPARATE TOPICS */}
          {step === "review" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-700">
                    {extractedTopics.length} {extractedTopics.length === 1 ? "Topic" : "Topics"} Extracted
                  </span>
                  <span className="text-xs text-gray-500 dark:text-slate-400">
                    Review and customize topics before importing into the curriculum.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("upload")}
                  className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-slate-200 underline cursor-pointer"
                >
                  Upload different file
                </button>
              </div>

              {/* Topic Cards List */}
              <div className="space-y-3">
                {extractedTopics.map((topic, idx) => {
                  const isPreviewOpen = previewingTopicIndex === idx;

                  return (
                    <div
                      key={topic.id || idx}
                      className="rounded-2xl border border-gray-200 dark:border-slate-700 bg-gray-50/60 dark:bg-slate-800/40 p-4 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-[#166534] text-white text-[10px] font-bold uppercase tracking-wider">
                              {topic.chapter}
                            </span>
                            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                              {topic.categoryLabel}
                            </span>
                          </div>

                          {/* Editable Title */}
                          <div>
                            <input
                              type="text"
                              value={topic.title}
                              onChange={(e) => handleTopicTitleChange(idx, e.target.value)}
                              className="text-sm font-bold text-gray-900 dark:text-slate-100 bg-transparent border-b border-dashed border-gray-300 dark:border-slate-600 focus:border-emerald-500 focus:outline-none w-full pb-0.5"
                              placeholder="Topic Title"
                            />
                          </div>

                          {/* Editable Summary */}
                          <div>
                            <textarea
                              rows={2}
                              value={topic.summary}
                              onChange={(e) => handleTopicSummaryChange(idx, e.target.value)}
                              className="w-full text-xs text-gray-600 dark:text-slate-300 bg-white/70 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-700 rounded-xl p-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
                              placeholder="Topic Summary"
                            />
                          </div>
                        </div>

                        {/* Card Controls */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setPreviewingTopicIndex(isPreviewOpen ? null : idx)}
                            title={isPreviewOpen ? "Hide formatted preview" : "Preview formatted layout"}
                            className="p-1.5 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer flex items-center gap-1 text-xs"
                          >
                            {isPreviewOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            <span>{isPreviewOpen ? "Close" : "Preview"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveTopic(idx)}
                            title="Exclude this topic from import"
                            className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Expandable Formatted Content Preview */}
                      <AnimatePresence>
                        {isPreviewOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-3 border-t border-gray-200 dark:border-slate-700"
                          >
                            <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-gray-100 dark:border-slate-800 max-h-72 overflow-y-auto">
                              <TopicContentRenderer
                                content={topic.details}
                                image={topic.image}
                                title={topic.title}
                                category={topic.categoryLabel}
                              />

                              {/* Examples preview */}
                              {topic.examples && topic.examples.length > 0 && (
                                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
                                  <h5 className="text-xs font-bold text-gray-900 dark:text-slate-100 mb-2">
                                    Practice Problems ({topic.examples.length})
                                  </h5>
                                  <div className="space-y-2">
                                    {topic.examples.map((ex, exIdx) => (
                                      <div
                                        key={exIdx}
                                        className="text-[11px] p-2.5 rounded-lg bg-gray-50 dark:bg-slate-800/80 font-mono whitespace-pre-wrap text-gray-700 dark:text-slate-300"
                                      >
                                        {ex}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Cancel
          </button>

          {step === "upload" && (
            <button
              type="button"
              disabled={!selectedFile}
              onClick={handleStartParsing}
              className="px-5 py-2 text-xs font-bold rounded-xl text-white bg-[#166534] dark:bg-emerald-600 hover:bg-[#14532d] dark:hover:bg-emerald-700 transition cursor-pointer shadow-md disabled:opacity-40 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Parse &amp; Separate Topics</span>
            </button>
          )}

          {step === "review" && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("upload")}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                disabled={extractedTopics.length === 0 || isSaving}
                onClick={handleConfirmAndSave}
                className="px-6 py-2 text-xs font-bold rounded-xl text-white bg-[#166534] dark:bg-emerald-600 hover:bg-[#14532d] dark:hover:bg-emerald-700 transition cursor-pointer shadow-md disabled:opacity-40 flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Importing Topics...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Import {extractedTopics.length} Topics into Curriculum</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
