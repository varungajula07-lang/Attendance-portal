"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { AttendanceRecord } from "@/types/attendance";
import {
  buildMonthlyCalendarGrid,
  CalendarDayCell,
  formatDisplayDate,
} from "@/lib/attendanceUtils";
import { PeriodBreakdownTable } from "@/components/attendance/PeriodBreakdownTable";

interface MonthlyAttendanceCalendarProps {
  records: AttendanceRecord[];
  initialYear?: number;
  initialMonthZeroBased?: number;
  initialSelectedDate?: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthlyAttendanceCalendar({
  records,
  initialYear = 2026,
  initialMonthZeroBased = 10, // November (0-indexed)
  initialSelectedDate = "2026-11-30",
}: MonthlyAttendanceCalendarProps) {
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonthZeroBased);
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate);

  const cells = useMemo(
    () => buildMonthlyCalendarGrid(year, month, records),
    [year, month, records]
  );

  const monthTitle = new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const selectedCell: CalendarDayCell | undefined = cells.find(
    (c) => c.isoDate === selectedDate
  );

  const selectedDateRecords = useMemo(
    () =>
      records
        .filter((r) => r.date === selectedDate)
        .sort((a, b) => a.period - b.period),
    [records, selectedDate]
  );

  const goPrevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-7">
        {/* Calendar Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f294a]/10 text-[#0f294a]">
              <CalendarDays className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{monthTitle}</h3>
              <p className="text-xs text-slate-500">
                Click any date to inspect period-wise attendance
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrevMonth}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-emerald-500" />
            Fully Present
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-amber-400" />
            Partially Attended
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-rose-500" />
            Fully Absent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-slate-300" />
            Holiday / No Classes
          </span>
        </div>

        {/* Weekday headers */}
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-slate-500">
          {WEEKDAYS.map((day) => (
            <div key={day} className="py-1">
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="mt-1 grid grid-cols-7 gap-1.5">
          {cells.map((cell) => {
            const isSelected = cell.isoDate === selectedDate;
            let colorClass =
              "border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200/70";

            if (!cell.isCurrentMonth) {
              colorClass =
                "border-transparent bg-slate-50 text-slate-300 hover:bg-slate-100";
            } else if (cell.kind === "present") {
              colorClass =
                "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100";
            } else if (cell.kind === "partial") {
              colorClass =
                "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100";
            } else if (cell.kind === "absent") {
              colorClass =
                "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100";
            }

            const dotClass =
              cell.kind === "present"
                ? "bg-emerald-500"
                : cell.kind === "partial"
                ? "bg-amber-500"
                : cell.kind === "absent"
                ? "bg-rose-500"
                : "bg-slate-400";

            return (
              <button
                key={cell.isoDate}
                type="button"
                onClick={() => setSelectedDate(cell.isoDate)}
                className={`flex min-h-[62px] flex-col items-center justify-between rounded-xl border p-2 text-xs transition-all ${colorClass} ${
                  isSelected ? "ring-2 ring-[#0f294a] ring-offset-1" : ""
                }`}
              >
                <span className="font-bold tabular-nums">{cell.dayNumber}</span>
                {cell.isCurrentMonth && (
                  <span className="flex items-center gap-1">
                    <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                    {cell.totalCount > 0 && (
                      <span className="text-[10px] font-semibold tabular-nums">
                        {cell.presentCount}/{cell.totalCount}
                      </span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected date period details */}
      <div className="space-y-4 xl:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Selected Date Details
          </p>
          <h4 className="mt-1 text-base font-bold text-slate-900">
            {formatDisplayDate(selectedDate)}
          </h4>
          {selectedCell?.holidayLabel && selectedDateRecords.length === 0 && (
            <p className="mt-2 inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              {selectedCell.holidayLabel} — No scheduled classes
            </p>
          )}
        </div>

        <PeriodBreakdownTable
          date={selectedDate}
          records={selectedDateRecords}
          title={`Periods on ${formatDisplayDate(selectedDate)}`}
        />
      </div>
    </div>
  );
}
