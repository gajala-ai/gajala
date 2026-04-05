import type { PipelineInfo } from "@/lib/types";
import StatusBadge from "./StatusBadge";

const stages = [
  { key: "SCOUTING", label: "Scout", emoji: "🔍" },
  { key: "VALIDATING", label: "Validate", emoji: "⚖️" },
  { key: "ARCHITECTING", label: "Architect", emoji: "🏗️" },
  { key: "BUILDING", label: "Build", emoji: "💻" },
  { key: "MARKETING", label: "Market", emoji: "📢" },
];

function stageIndex(status: string): number {
  const idx = stages.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : -1;
}

export default function PipelineStatus({ pipeline }: { pipeline: PipelineInfo }) {
  const current = stageIndex(pipeline.status);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-zinc-100">Pipeline Status</h2>
        <StatusBadge status={pipeline.status} />
      </div>

      <div className="flex items-center gap-0">
        {stages.map((s, i) => {
          const done = current > i;
          const active = current === i;
          return (
            <div key={s.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all ${
                    active
                      ? "bg-amber-500/20 ring-2 ring-amber-500/50 scale-110"
                      : done
                      ? "bg-emerald-500/15 ring-1 ring-emerald-500/30"
                      : "bg-zinc-800 ring-1 ring-zinc-700"
                  }`}
                >
                  {s.emoji}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    active ? "text-amber-400" : done ? "text-emerald-400" : "text-zinc-500"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < stages.length - 1 && (
                <div
                  className={`h-px flex-1 min-w-4 ${
                    done ? "bg-emerald-500/40" : "bg-zinc-700"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {pipeline.lastCompletedRun && (
        <p className="mt-5 text-xs text-zinc-500">
          Last completed run:{" "}
          {typeof pipeline.lastCompletedRun === "object"
            ? JSON.stringify(pipeline.lastCompletedRun).slice(0, 80)
            : String(pipeline.lastCompletedRun)}
        </p>
      )}
    </div>
  );
}
