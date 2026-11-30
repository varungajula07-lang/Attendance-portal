import React from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Lock,
  AlertCircle,
} from "lucide-react";

type BadgeVariant =
  | "Present"
  | "Absent"
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Locked"
  | "Full Present"
  | "Partial";

interface AttendanceStatusBadgeProps {
  status: BadgeVariant;
  size?: "sm" | "md";
}

const STYLES: Record<
  BadgeVariant,
  { wrapper: string; icon: React.ReactNode; label: string }
> = {
  Present: {
    wrapper: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    label: "Present",
  },
  Absent: {
    wrapper: "bg-rose-50 text-rose-700 border-rose-200",
    icon: <XCircle className="h-3.5 w-3.5 text-rose-600" />,
    label: "Absent",
  },
  Pending: {
    wrapper: "bg-amber-50 text-amber-700 border-amber-200",
    icon: <Clock className="h-3.5 w-3.5 text-amber-600" />,
    label: "Pending",
  },
  Approved: {
    wrapper: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    label: "Approved",
  },
  Rejected: {
    wrapper: "bg-rose-50 text-rose-700 border-rose-200",
    icon: <XCircle className="h-3.5 w-3.5 text-rose-600" />,
    label: "Rejected",
  },
  Locked: {
    wrapper: "bg-blue-50 text-[#0f294a] border-blue-200",
    icon: <Lock className="h-3.5 w-3.5 text-blue-700" />,
    label: "Submitted and Locked",
  },
  "Full Present": {
    wrapper: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    label: "Full Present",
  },
  Partial: {
    wrapper: "bg-amber-50 text-amber-700 border-amber-200",
    icon: <AlertCircle className="h-3.5 w-3.5 text-amber-600" />,
    label: "Partial Attendance",
  },
};

export function AttendanceStatusBadge({
  status,
  size = "sm",
}: AttendanceStatusBadgeProps) {
  const cfg = STYLES[status];
  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap ${pad} ${cfg.wrapper}`}
    >
      {cfg.icon}
      <span>{cfg.label}</span>
    </span>
  );
}
