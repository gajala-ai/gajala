import { getStatus } from "@/lib/api";
import AgentCard from "@/components/AgentCard";

export const revalidate = 30;

export const metadata = {
  title: "Agents — Gajala Dashboard",
};

export default async function AgentsPage() {
  let status;
  try {
    status = await getStatus();
  } catch {
    return (
      <div className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-zinc-500">Could not load agent data.</p>
      </div>
    );
  }

  const activeCount = status.agents.filter((a) => a.status === "active").length;
  const idleCount = status.agents.filter((a) => a.status === "idle").length;
  const pendingCount = status.agents.filter((a) => a.status === "not_onboarded").length;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
          Agents
        </h1>
        <p className="text-zinc-400">
          {activeCount} active · {idleCount} idle · {pendingCount} pending onboarding
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {status.agents.map((agent) => (
          <div key={agent.id} className="flex flex-col">
            <AgentCard agent={agent} />
            <div className="mt-3 px-2">
              <AgentDetails agent={agent} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentDetails({ agent }: { agent: { id: string; name: string; role: string; status: string } }) {
  const descriptions: Record<string, string> = {
    main: "Orchestrates the entire pipeline. Spawns sub-agents, enforces quality gates between stages, tracks pipeline state, and reports status to Discord.",
    scout: "Browses Reddit, Hacker News, ProductHunt, and developer communities daily to discover recurring pain points and frustrations people would pay to solve.",
    validator: "Plays skeptic — independently verifies Scout's findings, checks for existing solutions, assesses buildability within 2 weeks, and approves at most one idea per cycle.",
    architect: "Takes validated ideas and writes complete technical blueprints — tech stack, folder structure, data models, modules, testing plan, and step-by-step checklists.",
    developer: "Builds the entire product from the blueprint, runs tests, deploys to the right platform (Chrome Web Store, VS Code Marketplace, npm, Vercel, etc.).",
    marketer: "Returns to the original threads where the pain was found and introduces the solution authentically — not as spam, but as a genuine helpful reply.",
  };

  return (
    <p className="text-xs text-zinc-500 leading-relaxed">
      {descriptions[agent.id] || agent.role}
    </p>
  );
}
