import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function parseDateStr(value: string): { year: number; month: number; day: number } | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return { year: y, month: m - 1, day: d };
}

function formatDisplayDate(value: string): string {
  const parsed = parseDateStr(value);
  if (!parsed) return "";
  return `${SHORT_MONTHS[parsed.month]} ${parsed.day}, ${parsed.year}`;
}

interface DeadlineDatePickerProps {
  value: string;
  onChange: (value: string) => void;
}

export const DeadlineDatePicker: React.FC<DeadlineDatePickerProps> = ({
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [monthMode, setMonthMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => new Date(), []);
  const parsed = parseDateStr(value);

  const [viewYear, setViewYear] = useState<number>(
    parsed?.year ?? today.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState<number>(
    parsed?.month ?? today.getMonth()
  );

  useEffect(() => {
    if (open) {
      const p = parseDateStr(value);
      setViewYear(p?.year ?? today.getFullYear());
      setViewMonth(p?.month ?? today.getMonth());
      setMonthMode(false);
    }
  }, [open, value, today]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const cells: Array<{
      year: number;
      month: number;
      day: number;
      inCurrentMonth: boolean;
    }> = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const prevM = viewMonth === 0 ? 11 : viewMonth - 1;
      const prevY = viewMonth === 0 ? viewYear - 1 : viewYear;
      cells.push({
        year: prevY,
        month: prevM,
        day: daysInPrevMonth - i,
        inCurrentMonth: false,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        year: viewYear,
        month: viewMonth,
        day: d,
        inCurrentMonth: true,
      });
    }

    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      const nextM = viewMonth === 11 ? 0 : viewMonth + 1;
      const nextY = viewMonth === 11 ? viewYear + 1 : viewYear;
      cells.push({
        year: nextY,
        month: nextM,
        day: d,
        inCurrentMonth: false,
      });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (monthMode) {
      setViewYear((y) => y - 1);
      return;
    }
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (monthMode) {
      setViewYear((y) => y + 1);
      return;
    }
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDate = (y: number, m: number, d: number) => {
    onChange(`${y}-${pad2(m + 1)}-${pad2(d)}`);
    setOpen(false);
  };

  const displayValue = formatDisplayDate(value);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
          open
            ? "border-[#166534] dark:border-emerald-500 ring-2 ring-[#166534]/20 dark:ring-emerald-500/20"
            : "border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500"
        }`}
      >
        <span
          className={
            displayValue
              ? "text-gray-800 dark:text-slate-100"
              : "text-gray-400 dark:text-slate-400"
          }
        >
          {displayValue || "Select date..."}
        </span>
        <CalendarIcon className="w-3.5 h-3.5 text-[#166534] dark:text-emerald-400 shrink-0" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full mt-2 z-50 w-72 rounded-2xl bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-700 shadow-2xl p-3.5 select-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => setMonthMode((m) => !m)}
                className="px-2.5 py-1 rounded-lg text-xs font-extrabold text-gray-800 dark:text-slate-100 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer flex items-center gap-1"
              >
                <span>
                  {monthMode
                    ? `${viewYear}`
                    : `${MONTH_NAMES[viewMonth]} ${viewYear}`}
                </span>
                <span className="text-[10px] text-[#166534] dark:text-emerald-400">
                  ▾
                </span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {monthMode ? (
              <div className="grid grid-cols-3 gap-1.5 py-1">
                {SHORT_MONTHS.map((mName, idx) => {
                  const isCurrent = idx === viewMonth;
                  return (
                    <button
                      key={mName}
                      type="button"
                      onClick={() => {
                        setViewMonth(idx);
                        setMonthMode(false);
                      }}
                      className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#166534] dark:bg-emerald-600 text-white shadow-xs"
                          : "text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {mName}
                    </button>
                  );
                })}
              </div>
            ) : (
              <>
                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-1 mb-1">
                  {WEEKDAYS.map((wd) => (
                    <div
                      key={wd}
                      className="text-center text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 py-1"
                    >
                      {wd}
                    </div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((cell, idx) => {
                    const isSelected =
                      parsed &&
                      parsed.year === cell.year &&
                      parsed.month === cell.month &&
                      parsed.day === cell.day;
                    const isToday =
                      today.getFullYear() === cell.year &&
                      today.getMonth() === cell.month &&
                      today.getDate() === cell.day;

                    return (
                      <button
                        key={`${cell.year}-${cell.month}-${cell.day}-${idx}`}
                        type="button"
                        onClick={() => selectDate(cell.year, cell.month, cell.day)}
                        className={`h-8 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? "bg-[#166534] dark:bg-emerald-600 text-white font-bold shadow-sm shadow-[#166534]/30"
                            : isToday
                            ? "ring-1 ring-[#166534] dark:ring-emerald-400 text-[#166534] dark:text-emerald-400 font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                            : cell.inCurrentMonth
                            ? "text-gray-800 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800"
                            : "text-gray-300 dark:text-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800/50"
                        }`}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Footer */}
            <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() =>
                  selectDate(
                    today.getFullYear(),
                    today.getMonth(),
                    today.getDate()
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-[#166534] dark:text-emerald-400 text-[11px] font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition cursor-pointer"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function parseTimeStr(value: string): { hour12: number; minute: number; period: "AM" | "PM" } {
  if (!value || !/^\d{2}:\d{2}$/.test(value)) {
    return { hour12: 11, minute: 59, period: "PM" };
  }
  const [h24, m] = value.split(":").map(Number);
  const period: "AM" | "PM" = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hour12: h12, minute: m, period };
}

function to24HourStr(hour12: number, minute: number, period: "AM" | "PM"): string {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return `${pad2(h24)}:${pad2(minute)}`;
}

function formatDisplayTime(value: string): string {
  if (!value || !/^\d{2}:\d{2}$/.test(value)) return "";
  const { hour12, minute, period } = parseTimeStr(value);
  return `${pad2(hour12)}:${pad2(minute)} ${period}`;
}

interface DeadlineTimePickerProps {
  value: string;
  onChange: (value: string) => void;
}

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES_60 = Array.from({ length: 60 }, (_, i) => i);

const TIME_PRESETS = [
  { label: "8:00 AM", val: "08:00" },
  { label: "12:00 PM", val: "12:00" },
  { label: "5:00 PM", val: "17:00" },
  { label: "11:59 PM", val: "23:59" },
];

export const DeadlineTimePicker: React.FC<DeadlineTimePickerProps> = ({
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const parsed = parseTimeStr(value);
  const hasValue = Boolean(value && /^\d{2}:\d{2}$/.test(value));

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const displayValue = formatDisplayTime(value);

  const updateTime = (h12: number, min: number, per: "AM" | "PM") => {
    onChange(to24HourStr(h12, min, per));
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
          open
            ? "border-[#166534] dark:border-emerald-500 ring-2 ring-[#166534]/20 dark:ring-emerald-500/20"
            : "border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500"
        }`}
      >
        <span
          className={
            displayValue
              ? "text-gray-800 dark:text-slate-100"
              : "text-gray-400 dark:text-slate-400"
          }
        >
          {displayValue || "Select time..."}
        </span>
        <Clock className="w-3.5 h-3.5 text-[#166534] dark:text-emerald-400 shrink-0" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 sm:right-0 sm:left-auto top-full mt-2 z-50 w-72 rounded-2xl bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-700 shadow-2xl p-3.5 select-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                Select Deadline Time
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close time picker"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Presets */}
            <div className="grid grid-cols-4 gap-1 mb-3">
              {TIME_PRESETS.map((preset) => {
                const active = value === preset.val;
                return (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => {
                      onChange(preset.val);
                      setOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                      active
                        ? "bg-[#166534] dark:bg-emerald-600 text-white border-[#166534] dark:border-emerald-600"
                        : "bg-gray-50 dark:bg-slate-800/70 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* 3-Column Hour / Minute / AM-PM Selector */}
            <div className="grid grid-cols-3 gap-2 border border-gray-100 dark:border-slate-800 rounded-xl p-2 bg-gray-50/70 dark:bg-slate-900/40">
              {/* Hours */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-center text-gray-400 dark:text-slate-500 pb-1">
                  HR
                </span>
                <div className="h-44 overflow-y-auto space-y-1 pr-0.5">
                  {HOURS_12.map((h) => {
                    const active = hasValue && parsed.hour12 === h;
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() =>
                          updateTime(h, parsed.minute, parsed.period)
                        }
                        className={`w-full py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#166534] dark:bg-emerald-600 text-white shadow-xs"
                            : "text-gray-700 dark:text-slate-300 hover:bg-gray-200/70 dark:hover:bg-slate-800"
                        }`}
                      >
                        {pad2(h)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minutes */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-center text-gray-400 dark:text-slate-500 pb-1">
                  MIN
                </span>
                <div className="h-44 overflow-y-auto space-y-1 pr-0.5">
                  {MINUTES_60.map((m) => {
                    const active = hasValue && parsed.minute === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          updateTime(parsed.hour12, m, parsed.period)
                        }
                        className={`w-full py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#166534] dark:bg-emerald-600 text-white shadow-xs"
                            : "text-gray-700 dark:text-slate-300 hover:bg-gray-200/70 dark:hover:bg-slate-800"
                        }`}
                      >
                        {pad2(m)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* AM / PM */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-center text-gray-400 dark:text-slate-500 pb-1">
                  AM/PM
                </span>
                <div className="space-y-1.5 pt-0.5">
                  {(["AM", "PM"] as const).map((p) => {
                    const active = hasValue && parsed.period === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() =>
                          updateTime(parsed.hour12, parsed.minute, p)
                        }
                        className={`w-full py-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#166534] dark:bg-emerald-600 text-white shadow-xs"
                            : "text-gray-700 dark:text-slate-300 hover:bg-gray-200/70 dark:hover:bg-slate-800"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!hasValue) {
                    updateTime(parsed.hour12, parsed.minute, parsed.period);
                  }
                  setOpen(false);
                }}
                className="px-3 py-1 rounded-lg bg-[#166534] dark:bg-emerald-600 text-white text-[11px] font-bold hover:opacity-90 transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
