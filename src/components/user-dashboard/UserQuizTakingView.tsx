import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Check,
  Loader2,
  AlertTriangle,
  ShieldAlert,
  Lock,
  Send,
  XCircle,
} from "lucide-react";
import type { StudentAvailableQuiz } from "../../types/dashboard";
import {
  getQuizLockStatus,
  recordQuizWarning,
  getForfeitedQuestions,
  addForfeitedQuestion,
} from "../../utils/quizLockManager";

interface UserQuizTakingViewProps {
  activeTakingQuiz: StudentAvailableQuiz;
  currentQuestionIndex: number;
  setCurrentQuestionIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedAnswers: Record<string, string>;
  onSelectAnswer: (questionId: string, choiceOrText: string) => void;
  quizTimerSeconds: number;
  isSubmittingQuiz: boolean;
  onExitQuiz: () => void;
  onSubmitQuiz: (options?: { forceSubmit?: boolean; violationReason?: string }) => void | Promise<void>;
  formatSeconds: (sec: number) => string;
  studentKey?: string;
  studentName?: string;
  onQuizLocked?: (quizId: string) => void;
  onReturnToQuizzes?: () => void;
}

export const UserQuizTakingView: React.FC<UserQuizTakingViewProps> = ({
  activeTakingQuiz,
  currentQuestionIndex,
  setCurrentQuestionIndex,
  selectedAnswers,
  onSelectAnswer,
  quizTimerSeconds,
  isSubmittingQuiz,
  onExitQuiz,
  onSubmitQuiz,
  formatSeconds,
  studentKey = "student",
  studentName = "Student",
  onQuizLocked,
  onReturnToQuizzes,
}) => {
  const currentQuestion = activeTakingQuiz.questions[currentQuestionIndex];
  const pointsPerItem = activeTakingQuiz.pointsPerItem || 1;
  const totalMaxScore = activeTakingQuiz.questions.length * pointsPerItem;

  // Initial Lock & Warning state
  const initialLockStatus = getQuizLockStatus(activeTakingQuiz.id, studentKey);
  const [warningCount, setWarningCount] = useState<number>(
    initialLockStatus.warningCount || 0
  );
  const [isLocked, setIsLocked] = useState<boolean>(
    initialLockStatus.isLocked || false
  );
  const [forfeitedIndices, setForfeitedIndices] = useState<Set<number>>(() => {
    return new Set(getForfeitedQuestions(activeTakingQuiz.id, studentKey));
  });
  const [violationModal, setViolationModal] = useState<{
    isOpen: boolean;
    forfeitedQuestionNum: number;
    nextQuestionNum?: number;
  } | null>(null);
  const [isAutoSubmittingViolation, setIsAutoSubmittingViolation] = useState<boolean>(false);

  const lastViolationTimeRef = useRef<number>(0);

  // Check initial locked state
  useEffect(() => {
    if (initialLockStatus.isLocked && onQuizLocked) {
      onQuizLocked(activeTakingQuiz.id);
    }
  }, [initialLockStatus.isLocked, activeTakingQuiz.id, onQuizLocked]);

  // Ensure current question is never a forfeited question
  useEffect(() => {
    if (forfeitedIndices.has(currentQuestionIndex)) {
      let nextIdx = currentQuestionIndex + 1;
      while (nextIdx < activeTakingQuiz.questions.length && forfeitedIndices.has(nextIdx)) {
        nextIdx++;
      }
      if (nextIdx < activeTakingQuiz.questions.length) {
        setCurrentQuestionIndex(nextIdx);
      }
    }
  }, [currentQuestionIndex, forfeitedIndices, activeTakingQuiz.questions.length]);

  // Tab switch violation trigger (1 Warning Rule)
  const handleTabSwitchViolation = () => {
    if (isLocked || isSubmittingQuiz || isAutoSubmittingViolation) return;

    const now = Date.now();
    // Guard against double events (e.g. blur + visibilitychange firing concurrently within 1200ms)
    if (now - lastViolationTimeRef.current < 1200) {
      return;
    }
    lastViolationTimeRef.current = now;

    if (warningCount === 0) {
      // ===== VIOLATION 1: 1 WARNING ONLY =====
      // 1. Forfeit current question (0 score)
      const currentQ = activeTakingQuiz.questions[currentQuestionIndex];
      const forfeitedNum = currentQuestionIndex + 1;
      const isLastQuestion = currentQuestionIndex >= activeTakingQuiz.questions.length - 1;

      // Add to persistent forfeited list
      const updatedList = addForfeitedQuestion(activeTakingQuiz.id, studentKey, currentQuestionIndex);
      setForfeitedIndices(new Set(updatedList));

      // Clear student's answer for this question so 0 pts are given
      if (currentQ?.id) {
        onSelectAnswer(currentQ.id, "");
      }

      // Record 1 warning in lock manager
      recordQuizWarning(
        activeTakingQuiz.id,
        studentKey,
        activeTakingQuiz.title,
        studentName
      );
      setWarningCount(1);

      if (isLastQuestion) {
        // If on the last question, auto-submit with current score immediately
        setIsAutoSubmittingViolation(true);
        setIsLocked(true);
        onSubmitQuiz({
          forceSubmit: true,
          violationReason: "Final question forfeited due to tab-switch violation.",
        });
        return;
      }

      // Find next question index
      let nextIdx = currentQuestionIndex + 1;
      while (nextIdx < activeTakingQuiz.questions.length && updatedList.includes(nextIdx)) {
        nextIdx++;
      }

      // Move to next question automatically
      if (nextIdx < activeTakingQuiz.questions.length) {
        setCurrentQuestionIndex(nextIdx);
      }

      // Open Warning Modal
      setViolationModal({
        isOpen: true,
        forfeitedQuestionNum: forfeitedNum,
        nextQuestionNum: nextIdx < activeTakingQuiz.questions.length ? nextIdx + 1 : undefined,
      });
    } else {
      // ===== VIOLATION 2: ALT-TAB OR CTRL-TAB AGAIN =====
      // "if they alt tab again or ctrl tab it will make that, that will be their score they cannot retake it"
      setWarningCount(2);
      setIsLocked(true);
      setIsAutoSubmittingViolation(true);

      recordQuizWarning(
        activeTakingQuiz.id,
        studentKey,
        activeTakingQuiz.title,
        studentName
      );

      if (onQuizLocked) {
        onQuizLocked(activeTakingQuiz.id);
      }

      // Automatically submit the quiz with their current score!
      onSubmitQuiz({
        forceSubmit: true,
        violationReason: "Quiz auto-submitted due to second tab-switch violation (Alt-Tab / Ctrl-Tab).",
      });
    }
  };

  // Listen for tab switching, window blurring, and alt-tab / ctrl-tab shortcuts
  useEffect(() => {
    if (isLocked || isAutoSubmittingViolation) return;

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === "hidden") {
        handleTabSwitchViolation();
      }
    };

    const handleWindowBlur = () => {
      handleTabSwitchViolation();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Catch Alt+Tab or Ctrl+Tab combinations
      if (e.key === "Tab" && (e.altKey || e.ctrlKey)) {
        handleTabSwitchViolation();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLocked, isAutoSubmittingViolation, warningCount, currentQuestionIndex, activeTakingQuiz.id, studentKey, studentName]);

  const hasPreviousUnforfeitedQuestion = useMemo(() => {
    for (let i = currentQuestionIndex - 1; i >= 0; i--) {
      if (!forfeitedIndices.has(i)) return true;
    }
    return false;
  }, [currentQuestionIndex, forfeitedIndices]);

  return (
    <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-6 pb-24 relative">
      {/* ======================================================== */}
      {/* 1ST VIOLATION MODAL (1 WARNING ONLY + QUESTION FORFEITED) */}
      {/* ======================================================== */}
      <AnimatePresence>
        {violationModal && violationModal.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="w-full max-w-lg bg-white dark:bg-[#161F30] border-2 border-amber-500 rounded-3xl p-6 sm:p-8 shadow-2xl text-center flex flex-col items-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/70 border-2 border-amber-300 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-lg shadow-amber-600/20">
                <AlertTriangle className="w-8 h-8 animate-bounce" />
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                First & Only Warning (1 of 1)
              </span>

              <h2 className="text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
                Tab Switch Detected!
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
                You navigated away from this quiz window (Alt-Tab, Ctrl-Tab, or application switch).
              </p>

              <div className="w-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-4 text-left text-xs text-amber-900 dark:text-amber-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                  <Lock className="w-4 h-4 text-amber-600" />
                  <span>Question {violationModal.forfeitedQuestionNum} Forfeited & Locked</span>
                </div>
                <p className="leading-relaxed">
                  <strong>Question {violationModal.forfeitedQuestionNum}</strong> has been marked as <strong>forfeited (0 points)</strong>. You <strong>cannot go back</strong> to that question number.
                </p>
                {violationModal.nextQuestionNum && (
                  <p className="text-emerald-700 dark:text-emerald-400 font-bold">
                    You have been moved to Question {violationModal.nextQuestionNum} to continue your quiz.
                  </p>
                )}
                <div className="pt-2 border-t border-amber-200 dark:border-amber-900/60 text-red-600 dark:text-red-400 font-black">
                  ⚠️ STRICT NOTICE: If you Alt-Tab, Ctrl-Tab, or leave this window again, this quiz will be immediately terminated and auto-submitted with your current score. Retakes are NOT permitted!
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViolationModal(null)}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#15803d] via-[#166534] to-[#14532d] hover:opacity-95 text-white text-xs font-black shadow-lg shadow-[#166534]/25 transition cursor-pointer flex items-center justify-center gap-2 active:scale-98"
              >
                <span>I Understand, Proceed to Question {violationModal.nextQuestionNum || currentQuestionIndex + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 2ND VIOLATION OVERLAY (AUTO-SUBMISSION & FINAL SCORE)    */}
      {/* ======================================================== */}
      {(isAutoSubmittingViolation || isLocked) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="w-full max-w-lg bg-white dark:bg-[#161F30] border-2 border-red-500 rounded-3xl p-6 sm:p-8 shadow-2xl text-center flex flex-col items-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/70 border-2 border-red-300 dark:border-red-800 flex items-center justify-center text-red-600 dark:text-red-400 shadow-lg shadow-red-600/20">
              <ShieldAlert className="w-8 h-8 animate-pulse" />
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-800">
              Quiz Terminated • 2nd Violation Detected
            </span>

            <h2 className="text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
              Quiz Automatically Submitted
            </h2>

            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
              A second tab switch violation (Alt-Tab, Ctrl-Tab, or window navigation) was detected. In accordance with academic integrity regulations, your quiz session has ended.
            </p>

            <div className="w-full bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded-2xl p-4 text-xs text-red-700 dark:text-red-300 font-semibold text-center">
              Your earned score up to this point has been recorded as your final score. You cannot retake this quiz.
            </div>

            <div className="flex items-center justify-center gap-2 py-2 text-xs font-bold text-gray-500 dark:text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin text-red-600" />
              <span>Finalizing and submitting your score...</span>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Top Sticky/Header HUD Card */}
      <div className="relative overflow-hidden bg-white/95 dark:bg-[#161F30]/95 backdrop-blur-md border border-[#EAEBED] dark:border-[#1E2D45] rounded-[28px] p-5 sm:p-7 shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-100 dark:bg-[#1E2D45]">
          <motion.div
            className="h-full bg-gradient-to-r from-[#15803d] via-[#166534] to-[#14532d]"
            initial={{ width: 0 }}
            animate={{
              width: `${
                ((currentQuestionIndex + 1) /
                  activeTakingQuiz.questions.length) *
                100
              }%`,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>

        {/* Top Row: Back action + Category badge + Timer */}
        <div className="flex items-center justify-between gap-4 pt-1 mb-4">
          <button
            onClick={onExitQuiz}
            className="group flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-[#263347] text-xs font-bold text-gray-600 dark:text-[#94A3B8] hover:text-green-700 dark:hover:text-[#4ADE80] hover:border-green-200 dark:hover:border-[#166534]/50 hover:bg-green-50/50 dark:hover:bg-[#166534]/20 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Exit Quiz</span>
          </button>

          <div className="flex items-center gap-2">
            {warningCount > 0 && (
              <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 px-3 py-1 rounded-full animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                <span>Violation Warning: 1 / 1 (Final Chance)</span>
              </span>
            )}
            {activeTakingQuiz.designatedSubject && (
              <span className="text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 px-3 py-1 rounded-full">
                {activeTakingQuiz.designatedSubject}
              </span>
            )}
            <span className="text-xs font-extrabold uppercase tracking-wider bg-[#166534]/10 dark:bg-[#166534]/25 text-[#166534] dark:text-[#4ADE80] border border-[#166534]/20 dark:border-[#166534]/40 px-3 py-1 rounded-full">
              {activeTakingQuiz.topic}
            </span>
            {(() => {
              const hasLimit = Boolean(
                activeTakingQuiz.durationMinutes && activeTakingQuiz.durationMinutes > 0
              );
              const remaining = hasLimit
                ? Math.max(0, activeTakingQuiz.durationMinutes! * 60 - quizTimerSeconds)
                : quizTimerSeconds;
              const isLowTime = hasLimit && remaining <= 60;
              return (
                <div
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs border ${
                    isLowTime
                      ? "bg-red-600 text-white border-red-400 animate-pulse"
                      : "bg-[#1F242D] dark:bg-[#0B0F19] text-white border-transparent dark:border-[#263347]"
                  }`}
                >
                  <Clock className={`w-3.5 h-3.5 ${isLowTime ? "text-white" : "text-amber-400 animate-pulse"}`} />
                  <span className="tracking-wide font-mono">
                    {hasLimit ? `${formatSeconds(remaining)} left` : formatSeconds(quizTimerSeconds)}
                  </span>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Title & Stats Summary */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-gray-100 dark:border-[#1E2D45] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#111827] dark:text-[#F1F5F9] tracking-tight">
              {activeTakingQuiz.title}
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs font-semibold text-gray-500 dark:text-[#94A3B8]">
              <span>
                Question {currentQuestionIndex + 1} of{" "}
                {activeTakingQuiz.questions.length}
              </span>
              <span>•</span>
              <span>{pointsPerItem} pt each</span>
              <span>•</span>
              <span>{totalMaxScore} pts total</span>
            </div>
          </div>

          <div className="text-xs font-bold text-gray-500 dark:text-[#94A3B8]">
            Answered{" "}
            <span className="text-[#166534] dark:text-[#4ADE80] font-extrabold">
              {
                Object.keys(selectedAnswers).filter(
                  (k) => (selectedAnswers[k] || "").trim() !== ""
                ).length
              }
            </span>{" "}
            of {activeTakingQuiz.questions.length}
          </div>
        </div>

        {/* Question Numbers Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1 scrollbar-thin">
          {activeTakingQuiz.questions.map((q, idx) => {
            const isForfeited = forfeitedIndices.has(idx);
            const isAnswered = Boolean(
              selectedAnswers[q.id] && selectedAnswers[q.id].trim() !== ""
            );
            const isCurrent = idx === currentQuestionIndex;
            return (
              <button
                key={q.id || idx}
                disabled={isForfeited}
                onClick={() => {
                  if (!isForfeited) setCurrentQuestionIndex(idx);
                }}
                className={`w-9 h-9 shrink-0 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center ${
                  isForfeited
                    ? "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-300 dark:border-rose-800 cursor-not-allowed opacity-80"
                    : isCurrent
                    ? "bg-[#166534] text-white shadow-md shadow-[#166534]/25 scale-105 cursor-pointer"
                    : isAnswered
                    ? "bg-green-100 dark:bg-[#166534]/30 text-green-800 dark:text-[#4ADE80] border border-green-300 dark:border-[#166534]/50 cursor-pointer"
                    : "bg-gray-100 dark:bg-[#1E2D45] text-gray-600 dark:text-[#94A3B8] hover:bg-gray-200 dark:hover:bg-[#263347] cursor-pointer"
                }`}
                title={
                  isForfeited
                    ? `Question ${idx + 1} forfeited (Locked)`
                    : `Question ${idx + 1}`
                }
              >
                {isForfeited ? (
                  <Lock className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                ) : (
                  idx + 1
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Question Card */}
      {currentQuestion && (
        <motion.div
          key={currentQuestion.id || currentQuestionIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white dark:bg-[#161F30] border border-[#EAEBED] dark:border-[#1E2D45] rounded-[28px] p-6 sm:p-9 shadow-sm flex flex-col gap-6"
        >
          {/* Question Category & Type Header */}
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-black uppercase tracking-wider text-[#166534] dark:text-[#4ADE80] bg-green-50 dark:bg-[#166534]/20 border border-green-200 dark:border-[#166534]/40 px-3 py-1 rounded-full">
              Question {currentQuestionIndex + 1}
            </span>
            <span className="text-xs font-bold text-gray-400 dark:text-[#64748B] uppercase tracking-wider">
              {(currentQuestion?.questionType || "multiple_choice").replace("_", " ")}
            </span>
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-bold text-[#111827] dark:text-[#F1F5F9] leading-relaxed">
            {currentQuestion.prompt}
          </div>

          {/* Options / Answer Choices */}
          <div className="flex flex-col gap-3 pt-2">
            {(
              [
                ["A", currentQuestion.optionA],
                ["B", currentQuestion.optionB],
                ["C", currentQuestion.optionC],
                ["D", currentQuestion.optionD],
              ] as const
            ).map(([choiceKey, choiceText]) => {
              if (!choiceText) return null;
              const isSelected = selectedAnswers[currentQuestion.id] === choiceKey;

              return (
                <motion.button
                  key={choiceKey}
                  whileHover={{ scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                  type="button"
                  onClick={() => onSelectAnswer(currentQuestion.id, choiceKey)}
                  className={`group w-full p-4 sm:p-5 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "border-[#166534] dark:border-[#22C55E] bg-green-50/80 dark:bg-[#166534]/20 shadow-xs"
                      : "border-gray-200 dark:border-[#1E2D45] bg-[#F9FAFB] dark:bg-[#121927] hover:border-gray-300 dark:hover:border-[#263347] hover:bg-white dark:hover:bg-[#161F30]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center transition-all ${
                        isSelected
                          ? "bg-[#166534] text-white"
                          : "bg-gray-200 dark:bg-[#1E2D45] text-gray-700 dark:text-[#94A3B8] group-hover:bg-gray-300 dark:group-hover:bg-[#263347]"
                      }`}
                    >
                      {choiceKey}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-[#E2E8F0]">
                      {choiceText}
                    </span>
                  </div>

                  <div className="shrink-0 pl-2">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "border-[#166534] dark:border-[#22C55E] bg-[#166534] dark:bg-[#22C55E] text-white scale-105"
                          : "border-gray-300 dark:border-[#263347] bg-white dark:bg-[#1E2D45] group-hover:border-gray-400 dark:group-hover:border-[#334155]"
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom Navigation Toolbar */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-[#1E2D45] gap-3">
            <button
              type="button"
              disabled={!hasPreviousUnforfeitedQuestion}
              onClick={() => {
                let prevIdx = currentQuestionIndex - 1;
                while (prevIdx >= 0 && forfeitedIndices.has(prevIdx)) {
                  prevIdx--;
                }
                if (prevIdx >= 0) setCurrentQuestionIndex(prevIdx);
              }}
              className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-[#263347] text-xs font-bold text-gray-700 dark:text-[#CBD5E1] hover:bg-gray-50 dark:hover:bg-[#1E2D45] disabled:opacity-30 disabled:cursor-not-allowed transition flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentQuestionIndex < activeTakingQuiz.questions.length - 1 ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  let nextIdx = currentQuestionIndex + 1;
                  while (
                    nextIdx < activeTakingQuiz.questions.length &&
                    forfeitedIndices.has(nextIdx)
                  ) {
                    nextIdx++;
                  }
                  if (nextIdx < activeTakingQuiz.questions.length) {
                    setCurrentQuestionIndex(nextIdx);
                  }
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-[#15803d] via-[#166534] to-[#14532d] hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-md shadow-[#166534]/20 transition flex items-center gap-2 cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                disabled={isSubmittingQuiz}
                onClick={() => onSubmitQuiz()}
                className="px-7 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-60 text-white text-xs font-black rounded-xl shadow-lg shadow-emerald-700/25 transition flex items-center gap-2.5 cursor-pointer"
              >
                {isSubmittingQuiz ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Grading Quiz...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Submit Final Quiz</span>
                  </>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default UserQuizTakingView;
