"use client";

import React, { useMemo, useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import {
  AttendanceRecord,
  AttendanceStatus,
  PeriodSlot,
  Subject,
} from "@/types/attendance";
import { TODAY_DATE } from "@/data/mockData";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";

interface CorrectionRequestFormProps {
  studentId: string;
  studentRecords: AttendanceRecord[];
  subjects: Subject[];
  periodSlots: PeriodSlot[];
  onSubmit: (payload: {
    studentId: string;
    date: string;
    subjectId: string;
    period: number;
    currentStatus: AttendanceStatus;
    requestedStatus: AttendanceStatus;
    reason: string;
  }) => { ok: boolean; message: string };
}

export function CorrectionRequestForm({
  studentId,
  studentRecords,
  subjects,
  periodSlots,
  onSubmit,
}: CorrectionRequestFormProps) {
  const [date, setDate] = useState(TODAY_DATE);
  const [subjectId, setSubjectId] = useState(subjects[1]?.id ?? subjects[0]?.id ?? "");
  const [period, setPeriod] = useState<number>(2);
  const [requestedStatus, setRequestedStatus] =
    useState<AttendanceStatus>("Present");
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const matchedRecord = useMemo(
    () =>
      studentRecords.find(
        (r) =>
          r.date === date && r.subjectId === subjectId && r.period === period
      ),
    [studentRecords, date, subjectId, period]
  );

  const currentStatus: AttendanceStatus = matchedRecord?.status ?? "Absent";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSubmit({
      studentId,
      date,
      subjectId,
      period,
      currentStatus,
      requestedStatus,
      reason,
    });
    setFeedback(res);
    if (res.ok) {
      setReason("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="border-b border-slate-100 pb-3.5">
        <h3 className="text-base font-bold text-slate-900">
          Request Attendance Correction
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Students cannot directly edit attendance. Submit a request for your
          Class Teacher to review.
        </p>
      </div>

      {feedback && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Subject
          </label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Period
          </label>
          <select
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {periodSlots.map((slot) => (
              <option key={slot.period} value={slot.period}>
                {slot.label} ({slot.timeRange})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Current Attendance Status
          </label>
          <div className="flex h-[38px] items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3">
            <AttendanceStatusBadge status={currentStatus} />
            <span className="text-[11px] text-slate-500">
              {matchedRecord ? "From record" : "No record found"}
            </span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Requested Attendance Status
          </label>
          <div className="flex gap-3">
            {(["Present", "Absent"] as AttendanceStatus[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setRequestedStatus(st)}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  requestedStatus === st
                    ? "border-[#0f294a] bg-[#0f294a] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Reason for Correction
          </label>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explain why this attendance entry requires correction (e.g., library quiz duty, medical room visit)..."
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163761]"
        >
          <Send className="h-4 w-4" />
          <span>Submit Correction Request</span>
        </button>
      </div>
    </form>
  );
}
