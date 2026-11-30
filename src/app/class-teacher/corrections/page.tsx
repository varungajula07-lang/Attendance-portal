"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, FileEdit, History, X } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePortal } from "@/context/PortalContext";
import { AttendanceStatus, CorrectionRequest } from "@/types/attendance";
import { formatShortDate } from "@/lib/attendanceUtils";

export default function ClassTeacherCorrectionsPage() {
  const {
    currentUser,
    correctionRequests,
    correctionHistory,
    processCorrectionRequest,
  } = usePortal();

  const classId = currentUser?.assignedClassId ?? "CLS-8";
  const section = currentUser?.assignedSection ?? "A";

  const classRequests = useMemo(
    () =>
      correctionRequests.filter(
        (r) => r.classId === classId && r.section === section
      ),
    [correctionRequests, classId, section]
  );

  const classHistory = useMemo(
    () =>
      correctionHistory.filter(
        (h) => h.className === "Class 8" && h.section === section
      ),
    [correctionHistory, section]
  );

  const [activeRequest, setActiveRequest] = useState<CorrectionRequest | null>(
    null
  );
  const [correctedStatus, setCorrectedStatus] =
    useState<AttendanceStatus>("Present");
  const [decision, setDecision] = useState<"Approved" | "Rejected">("Approved");
  const [reason, setReason] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const openModal = (req: CorrectionRequest) => {
    setActiveRequest(req);
    setCorrectedStatus(req.requestedStatus);
    setDecision("Approved");
    setReason(
      req.status === "Pending"
        ? `Verified supporting reason: ${req.reason}`
        : req.reviewNote ?? ""
    );
  };

  const handleConfirm = () => {
    if (!activeRequest) return;
    const res = processCorrectionRequest({
      requestId: activeRequest.id,
      decision,
      correctedStatus,
      reason,
    });
    setConfirmOpen(false);
    setActiveRequest(null);
    setFeedback(res);
  };

  return (
    <PortalShell
      requiredRole="class_teacher"
      title="Correction Requests & Audit History"
      subtitle={`Review, approve, or reject attendance correction requests for Class 8 - Section ${section}`}
    >
      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Correction Requests Queue */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <FileEdit className="h-4 w-4 text-[#0f294a]" />
          <h2 className="text-base font-bold text-slate-900">
            Correction Requests ({classRequests.length})
          </h2>
        </div>

        {classRequests.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No correction requests"
              description="Requests submitted by students or subject teachers will appear here."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Date &amp; Period</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Original → Requested</th>
                  <th className="px-5 py-3.5">Reason</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {req.studentName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Roll {String(req.rollNumber).padStart(2, "0")} ·{" "}
                        {req.studentId}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <p className="font-medium text-slate-800 tabular-nums">
                        {formatShortDate(req.date)}
                      </p>
                      <p className="text-xs text-slate-500">
                        Period {req.period}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#0f294a]">
                      {req.subjectName}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <AttendanceStatusBadge status={req.currentStatus} />
                        <span className="text-slate-400">→</span>
                        <AttendanceStatusBadge status={req.requestedStatus} />
                      </div>
                    </td>
                    <td className="max-w-xs px-5 py-3.5 text-xs text-slate-600">
                      {req.reason}
                    </td>
                    <td className="px-5 py-3.5">
                      <AttendanceStatusBadge status={req.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      {req.status === "Pending" ? (
                        <button
                          type="button"
                          onClick={() => openModal(req)}
                          className="rounded-lg bg-[#0f294a] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
                        >
                          Open &amp; Correct
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Reviewed by {req.reviewedBy}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Simulated Correction Audit History */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <History className="h-4 w-4 text-[#0f294a]" />
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Correction History ({classHistory.length})
            </h2>
            <p className="text-xs text-slate-500">
              Audited log of every confirmed attendance correction
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Student Name</th>
                <th className="px-5 py-3.5">Subject &amp; Period</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Previous → Corrected</th>
                <th className="px-5 py-3.5">Reason</th>
                <th className="px-5 py-3.5">Corrected By &amp; Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classHistory.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {entry.studentName}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">
                    {entry.subjectName} · Period {entry.period}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-slate-700 tabular-nums">
                    {formatShortDate(entry.date)}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <AttendanceStatusBadge status={entry.previousStatus} />
                      <span className="text-slate-400">→</span>
                      <AttendanceStatusBadge status={entry.correctedStatus} />
                    </div>
                  </td>
                  <td className="max-w-xs px-5 py-3.5 text-xs text-slate-600">
                    {entry.reason}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-600">
                    <p className="font-semibold text-slate-800">
                      {entry.correctedBy}
                    </p>
                    <p className="text-slate-500 tabular-nums">
                      {entry.correctedAt}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review / Correction Modal */}
      {activeRequest && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Process Attendance Correction
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Request ID {activeRequest.id} · {activeRequest.requestedBy}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRequest(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <div>
                  <span className="text-slate-500">Student</span>
                  <p className="font-bold text-slate-900">
                    {activeRequest.studentName} (Roll{" "}
                    {String(activeRequest.rollNumber).padStart(2, "0")})
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Class &amp; Date</span>
                  <p className="font-bold text-slate-900">
                    {activeRequest.className}-{activeRequest.section} ·{" "}
                    {formatShortDate(activeRequest.date)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Subject &amp; Period</span>
                  <p className="font-bold text-slate-900">
                    {activeRequest.subjectName} (Period {activeRequest.period})
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Original Status</span>
                  <div className="mt-1">
                    <AttendanceStatusBadge status={activeRequest.currentStatus} />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Decision
                </label>
                <div className="flex gap-3">
                  {(["Approved", "Rejected"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDecision(d)}
                      className={`flex-1 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                        decision === d
                          ? d === "Approved"
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-rose-600 bg-rose-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {d === "Approved" ? "Approve & Correct" : "Reject Request"}
                    </button>
                  ))}
                </div>
              </div>

              {decision === "Approved" && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Corrected Attendance Status
                  </label>
                  <div className="flex gap-3">
                    {(["Present", "Absent"] as AttendanceStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setCorrectedStatus(st)}
                        className={`flex-1 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                          correctedStatus === st
                            ? "border-[#0f294a] bg-[#0f294a] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Correction / Review Reason (Required for Audit Log)
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter official correction note..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setActiveRequest(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!reason.trim()}
                onClick={() => setConfirmOpen(true)}
                className="rounded-lg bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163761] disabled:opacity-50"
              >
                Confirm {decision === "Approved" ? "Correction" : "Rejection"}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title={
          decision === "Approved"
            ? "Confirm Attendance Correction?"
            : "Confirm Request Rejection?"
        }
        description={
          decision === "Approved"
            ? `This will update ${activeRequest?.studentName}'s ${activeRequest?.subjectName} (Period ${activeRequest?.period}) record to ${correctedStatus} and log an audit history entry.`
            : `This will reject ${activeRequest?.studentName}'s correction request and keep the original status (${activeRequest?.currentStatus}).`
        }
        confirmLabel="Confirm"
        tone={decision === "Rejected" ? "danger" : "primary"}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </PortalShell>
  );
}
