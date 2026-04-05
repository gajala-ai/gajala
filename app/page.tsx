import { getStatus, getActivity, getBlueprints } from "@/lib/api";
import PipelineStatus from "@/components/PipelineStatus";
import AgentCard from "@/components/AgentCard";
import ActivityItem from "@/components/ActivityItem";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";

export const revalidate = 30;

export default async function DashboardPage() {
  let status, activity, blueprints;

  try {
    [status, activity, blueprints] = await Promise.all([
      getStatus(),
      getActivity(),
      getBlueprints(),
    ]);
  } catch {
    return <OfflineState />;
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
          Pipeline Dashboard
        </h1>
        <p className="text-zinc-400">
          Autonomous discovery, validation, and shipping of micro-products.
        </p>
      </header>

      <PipelineStatus pipeline={status.pipeline} />

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-zinc-100">Agents</h2>
          <Link
            href="/agents"
            className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {status.agents.map((a) => (
            <AgentCard key={a.id} agent={a} />
          ))}
        </div>
      </section>

      {blueprints.blueprints.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-zinc-100">
              Latest Blueprints
            </h2>
            <Link
              href="/blueprints"
              className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {blueprints.blueprints.slice(0, 3).map((bp) => (
              <Link
                key={bp.slug}
                href={`/blueprints/${bp.slug}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 hover:border-zinc-700 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xl">🏗️</span>
                  <StatusBadge status={bp.status} />
                </div>
                <h3 className="font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors mb-1">
                  {bp.name}
                </h3>
                <p className="text-sm text-zinc-400 line-clamp-2">
                  {bp.tagline}
                </p>
                {bp.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {bp.techStack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-zinc-800 text-xs text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-zinc-100">Recent Activity</h2>
          <Link
            href="/activity"
            className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="space-y-3">
          {activity.events.length > 0 ? (
            activity.events
              .slice(0, 5)
              .map((e, i) => <ActivityItem key={i} event={e} />)
          ) : (
            <p className="text-zinc-500 text-sm py-8 text-center">
              No activity recorded yet. The pipeline will start generating
              activity once agents run.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function OfflineState() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-12 text-center">
        <div className="text-4xl mb-4">🔌</div>
        <h2 className="text-xl font-bold text-zinc-200 mb-2">
          API Unavailable
        </h2>
        <p className="text-zinc-400 max-w-md mx-auto">
          The Gajala Dashboard API is not reachable. Make sure the API server is
          running and the environment variables are configured correctly.
        </p>
      </div>
    </div>
  );
}
