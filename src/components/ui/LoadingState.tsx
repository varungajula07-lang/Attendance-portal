import React from "react";

export function LoadingState({ label = "Loading attendance records..." }: { label?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <div className="flex flex-col items-center justify-center gap-3 py-6">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#0f294a]" />
        <p className="text-sm font-medium text-slate-500">{label}</p>
      </div>
    </div>
  );
}
