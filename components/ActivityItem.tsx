import type { ActivityEvent } from "@/lib/types";
import StatusBadge from "./StatusBadge";

const typeLabels: Record<string, { icon: string; label: string }> = {
  pipeline_run: { icon: "⚡", label: "Pipeline Run" },
  daily_log: { icon: "📝", label: "Daily Log" },
};

export default function ActivityItem({ event }: { event: ActivityEvent }) {
  const info = typeLabels[event.type] || { icon: "📌", label: event.type };

  return (
    <div className="flex gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 transition-colors">
      <div className="text-xl mt-0.5">{info.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1.5">
          <span className="text-sm font-semibold text-zinc-200">{info.label}</span>
          {event.status && <StatusBadge status={event.status} />}
          <span className="text-xs text-zinc-500 ml-auto whitespace-nowrap">{event.date}</span>
        </div>

        {event.summary && (
          <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">{event.summary}</p>
        )}

        {event.content && !event.summary && (
          <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2 font-mono">
            {event.content.slice(0, 200)}
          </p>
        )}

        {event.durationMs != null && event.durationMs > 0 && (
          <p className="text-xs text-zinc-600 mt-1.5">
            Duration: {(event.durationMs / 1000).toFixed(1)}s
            {event.model && ` · Model: ${event.model}`}
          </p>
        )}
      </div>
    </div>
  );
}
