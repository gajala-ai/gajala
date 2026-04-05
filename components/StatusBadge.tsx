const styles: Record<string, string> = {
  IDLE: "bg-zinc-700/50 text-zinc-300 ring-zinc-600",
  SCOUTING: "bg-blue-500/15 text-blue-400 ring-blue-500/30",
  VALIDATING: "bg-purple-500/15 text-purple-400 ring-purple-500/30",
  ARCHITECTING: "bg-teal-500/15 text-teal-400 ring-teal-500/30",
  BUILDING: "bg-orange-500/15 text-orange-400 ring-orange-500/30",
  COMPLETED: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
  FAILED: "bg-red-500/15 text-red-400 ring-red-500/30",
  active: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
  idle: "bg-zinc-700/50 text-zinc-400 ring-zinc-600",
  not_onboarded: "bg-zinc-800/50 text-zinc-500 ring-zinc-700",
  approved: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
  in_review: "bg-amber-500/15 text-amber-400 ring-amber-500/30",
  scouted: "bg-blue-500/15 text-blue-400 ring-blue-500/30",
  spec_complete: "bg-teal-500/15 text-teal-400 ring-teal-500/30",
  success: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
  error: "bg-red-500/15 text-red-400 ring-red-500/30",
};

const pulseStatuses = new Set(["SCOUTING", "VALIDATING", "ARCHITECTING", "BUILDING", "active"]);

export default function StatusBadge({ status }: { status: string }) {
  const cls = styles[status] || styles.IDLE;
  const pulse = pulseStatuses.has(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ring-1 ${cls}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {status.replace(/_/g, " ")}
    </span>
  );
}
