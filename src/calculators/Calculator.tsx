// Calculator.tsx — The ONE shared, unified Calculator UI for all 23 Linear Algebra tools
import { useState, useRef, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator as CalcIcon,
  Play,
  Trash2,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Info,
  GripHorizontal,
  X,
} from 'lucide-react';
import PDFExport from './PDFExport';
import {
  type LinearAlgebraCalculatorDefinition,
  getLinearAlgebraSolver,
} from './LinearAlgebraCalculatorData';
import type { SolverResult } from '../Calculus_One_Calculator/SolverTypes';

interface CalculatorProps {
  definition: LinearAlgebraCalculatorDefinition;
}

const LA_KEYPAD_BUTTONS: Array<{ label: string; insert: string }> = [
  { label: '[[a,b],[c,d]]', insert: '[[1, 2], [3, 4]]' },
  { label: '[a, b, c]', insert: '[1, 2, 3]' },
  { label: 'A =', insert: 'A = ' },
  { label: 'B =', insert: 'B = ' },
  { label: 'b =', insert: 'b = ' },
  { label: 'u =', insert: 'u = ' },
  { label: 'v =', insert: 'v = ' },
  { label: 'x', insert: 'x' },
  { label: 'y', insert: 'y' },
  { label: 'z', insert: 'z' },
  { label: '+', insert: ' + ' },
  { label: '−', insert: ' - ' },
  { label: '=', insert: ' = ' },
  { label: ',', insert: ', ' },
  { label: ';', insert: '; ' },
  { label: 'power =', insert: ', power = 2' },
];

export default function Calculator({ definition }: CalculatorProps) {
  const [input, setInput] = useState(definition.example || '');
  const [result, setResult] = useState<SolverResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSteps, setShowSteps] = useState(true);
  const [showKeypad, setShowKeypad] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const keypadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInput(definition.example || '');
    setResult(null);
    setShowKeypad(false);
  }, [definition.id]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (!showKeypad) return;
      const target = e.target as Node | null;
      if (
        target &&
        keypadRef.current &&
        !keypadRef.current.contains(target) &&
        textareaRef.current &&
        !textareaRef.current.contains(target)
      ) {
        setShowKeypad(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [showKeypad]);

  const insertSymbol = (textToInsert: string) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setInput((prev) => prev + textToInsert);
      return;
    }
    const start = textarea.selectionStart ?? input.length;
    const end = textarea.selectionEnd ?? input.length;
    const next = input.slice(0, start) + textToInsert + input.slice(end);
    setInput(next);
    setTimeout(() => {
      textarea.focus();
      const pos = start + textToInsert.length;
      textarea.setSelectionRange(pos, pos);
    }, 10);
  };

  const handleSolve = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    setIsLoading(true);
    const solver = getLinearAlgebraSolver(definition.solverType);
    if (!solver) {
      setResult({
        success: false,
        answer: '',
        steps: [],
        error: `Solver "${definition.solverType}" not found.`,
      });
      setIsLoading(false);
      return;
    }
    setResult(solver(input));
    setIsLoading(false);
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    if (textareaRef.current) textareaRef.current.focus();
  };

  const handleCopy = () => {
    if (!result?.answer) return;
    navigator.clipboard.writeText(result.answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const IconComponent = definition.icon || CalcIcon;

  return (
    <div className="space-y-6">
      {/* ── 1. CALCULATOR HEADER CARD ── */}
      <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#161F30] p-6 sm:p-7 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#166534] text-white flex items-center justify-center shadow-md shadow-[#166534]/20 shrink-0">
              <IconComponent className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#166534]/10 dark:bg-emerald-950/60 text-[#166534] dark:text-emerald-400 border border-transparent dark:border-emerald-800/40">
                  LINEAR ALGEBRA
                </span>
                <span className="text-xs text-gray-400 font-mono">
                  {definition.categoryLabel}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight mt-0.5">
                {definition.name}
              </h2>
            </div>
          </div>
        </div>

        <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-[#F0FDF4] dark:bg-emerald-950/30 border border-[#BBF7D0] dark:border-emerald-800/40 flex items-start gap-2.5 max-w-3xl">
          <Info className="w-4 h-4 text-[#166534] dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-gray-700 dark:text-slate-200 leading-relaxed">
            <span className="font-bold text-[#166534] dark:text-emerald-400">What this calculator can do: </span>
            {definition.description}
          </p>
        </div>

        {/* Quick Example Suggestion Chip */}
        {definition.example && (
          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-700/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#166534]" />
              <span>Example Problem:</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setInput(definition.example);
                setResult(null);
                if (textareaRef.current) textareaRef.current.focus();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-mono font-medium text-gray-800 dark:text-slate-200 transition cursor-pointer"
            >
              <span>{definition.example}</span>
              <span className="text-[10px] text-[#166534] dark:text-emerald-400 font-bold">
                Use
              </span>
            </button>
          </div>
        )}
      </div>

      {/* ── 2. INPUT & ACTIONS FORM WITH POP-OUT MATH KEYPAD ── */}
      <div className="relative">
        <form
          onSubmit={handleSolve}
          className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#161F30] p-5 sm:p-6 shadow-xs space-y-4 transition-colors"
        >
          <div className="flex items-center justify-between">
            <label
              htmlFor="la-math-input"
              className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-200"
            >
              Mathematical Expression / Input
            </label>
            <button
              type="button"
              onClick={() => {
                setShowKeypad((prev) => !prev);
                if (!showKeypad && textareaRef.current) textareaRef.current.focus();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                showKeypad
                  ? 'bg-[#166534] text-white shadow-xs'
                  : 'bg-[#F0FDF4] dark:bg-emerald-950/40 text-[#166534] dark:text-emerald-400 hover:bg-[#166534]/15 dark:hover:bg-emerald-900/50 border border-[#166534]/20 dark:border-emerald-800/50'
              }`}
            >
              <CalcIcon className="w-3.5 h-3.5" />
              <span>{showKeypad ? 'Hide Math Keypad' : 'Open Math Keypad'}</span>
            </button>
          </div>

          <div className="relative rounded-xl border border-gray-300 dark:border-slate-700/80 bg-[#0C1017] dark:bg-[#080D14] p-1 shadow-inner focus-within:border-[#166534] dark:focus-within:border-emerald-500 transition">
            <textarea
              id="la-math-input"
              ref={textareaRef}
              value={input}
              onFocus={() => setShowKeypad(true)}
              onClick={() => setShowKeypad(true)}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSolve();
                }
              }}
              placeholder={definition.placeholder}
              rows={3}
              className="w-full bg-transparent px-3.5 py-2.5 text-sm sm:text-base text-white placeholder-gray-500 font-mono outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 dark:text-slate-400">
            <span>Click input or toggle button above to pop out math symbols</span>
            <span>Press Enter or click Solve</span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            {input && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700/80 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-xs font-bold text-gray-700 dark:text-slate-200 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                <span>Clear</span>
              </button>
            )}

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:opacity-40 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#166534]/20 transition-all cursor-pointer active:scale-95"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Computing...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Calculate &amp; Solve</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* ── FLOATING MATH KEYPAD ── */}
        <AnimatePresence>
          {showKeypad && (
            <motion.div
              ref={keypadRef}
              drag={typeof window !== 'undefined' && window.innerWidth >= 640}
              dragMomentum={false}
              dragElastic={0.05}
              initial={{ opacity: 0, y: 15, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="relative mt-3 sm:mt-0 sm:absolute sm:right-0 sm:-top-36 md:-top-44 z-50 w-full sm:w-[350px] md:w-[370px] rounded-2xl border-2 border-[#166534]/25 dark:border-slate-700 bg-white/98 dark:bg-[#161F30]/98 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-[#166534]/20 dark:shadow-black/60 select-none transition-colors"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 dark:border-slate-700/80 cursor-grab active:cursor-grabbing">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#166534] text-white flex items-center justify-center shadow-xs">
                    <CalcIcon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
                      Math Keypad
                    </h3>
                    <GripHorizontal className="w-3.5 h-3.5 text-[#166534]/60" />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowKeypad(false)}
                  className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5 pt-3">
                {LA_KEYPAD_BUTTONS.map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => insertSymbol(btn.insert)}
                    className="px-2 py-2 rounded-lg bg-gray-100 hover:bg-[#166534] hover:text-white dark:bg-slate-800 dark:hover:bg-[#166534] text-gray-800 dark:text-slate-200 text-xs font-mono font-bold transition cursor-pointer truncate"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 3. VERIFIED RESULT & STEP-BY-STEP SOLUTION ── */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {!result.success ? (
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{result.error || 'Could not compute result.'}</span>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/80 dark:bg-emerald-950/30 p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#166534] dark:text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verified Result</span>
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534] dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <PDFExport
                        title={definition.name}
                        data={result.answer}
                        inputs={input}
                        steps={result.steps.map((s) => ({
                          step: s.title,
                          explanation: `${s.expression || ''} ${s.explanation || ''}`.trim(),
                        }))}
                      />
                    </div>
                  </div>
                  <div className="text-base sm:text-lg font-mono font-bold text-gray-900 dark:text-white break-words">
                    {result.answer}
                  </div>
                </div>

                {result.steps && result.steps.length > 0 && (
                  <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#161F30] overflow-hidden shadow-xs">
                    <button
                      type="button"
                      onClick={() => setShowSteps((s) => !s)}
                      className="w-full px-5 py-3.5 bg-gray-50 dark:bg-slate-800/60 flex items-center justify-between text-xs font-bold text-gray-700 dark:text-slate-200 cursor-pointer"
                    >
                      <span>Step-by-Step Solution ({result.steps.length} steps)</span>
                      {showSteps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {showSteps && (
                      <div className="divide-y divide-gray-100 dark:divide-slate-800">
                        {result.steps.map((step, i) => (
                          <div key={i} className="p-4 sm:p-5 space-y-1.5">
                            <div className="text-xs font-bold text-[#166534] dark:text-emerald-400">
                              Step {i + 1}: {step.title}
                            </div>
                            {step.expression && (
                              <div className="text-xs sm:text-sm font-mono bg-gray-50 dark:bg-[#080D14] px-3.5 py-2.5 rounded-xl text-gray-800 dark:text-slate-200 whitespace-pre-wrap border border-gray-100 dark:border-slate-800">
                                {step.expression}
                              </div>
                            )}
                            <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-800/40 flex items-start gap-2">
                              <Info className="w-3.5 h-3.5 text-[#166534] dark:text-emerald-400 shrink-0 mt-0.5" />
                              <p className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed">
                                <span className="font-bold text-[#166534] dark:text-emerald-400">Explanation: </span>
                                {step.explanation || `Perform ${step.title.toLowerCase()} to advance toward the final solution.`}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
