import type { Agent } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all hover:scale-[1.02] ${
        agent.status === "active"
          ? "border-emerald-500/30 bg-emerald-500/5 shadow-lg shadow-emerald-500/5"
          : agent.status === "not_onboarded"
          ? "border-zinc-800 bg-zinc-900/40 opacity-60"
          : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{agent.emoji}</div>
        <StatusBadge status={agent.status} />
      </div>
      <h3 className="text-lg font-bold text-zinc-100 mb-1">{agent.name}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{agent.role}</p>
    </div>
  );
}
