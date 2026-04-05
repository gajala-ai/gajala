import { getActivity, getRuns } from "@/lib/api";
import ActivityItem from "@/components/ActivityItem";

export const revalidate = 60;

export const metadata = {
  title: "Activity — Gajala Dashboard",
};

export default async function ActivityPage() {
  let activity, runs;
  try {
    [activity, runs] = await Promise.all([getActivity(), getRuns()]);
  } catch {
    return (
      <div className="mx-auto max-w-4xl px-6 py-10">
        <p className="text-zinc-500">Could not load activity data.</p>
      </div>
    );
  }

  const totalRuns = runs.total;
  const successfulRuns = runs.runs.filter((r) => r.status === "success").length;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
          Activity Timeline
        </h1>
        <p className="text-zinc-400">
          {totalRuns} pipeline runs recorded · {successfulRuns} successful
        </p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Runs" value={totalRuns} />
        <StatCard label="Successful" value={successfulRuns} />
        <StatCard
          label="Avg Duration"
          value={
            runs.runs.length > 0
              ? `${(
                  runs.runs.reduce((s, r) => s + r.durationMs, 0) /
                  runs.runs.length /
                  1000
                ).toFixed(0)}s`
              : "—"
          }
        />
      </div>

      <section className="space-y-3">
        {activity.events.length > 0 ? (
          activity.events.map((e, i) => <ActivityItem key={i} event={e} />)
        ) : (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-12 text-center">
            <div className="text-4xl mb-4">📋</div>
            <h2 className="text-lg font-bold text-zinc-200 mb-2">
              No activity yet
            </h2>
            <p className="text-zinc-500 max-w-md mx-auto">
              Activity will appear here once agents start running. The daily
              cron triggers at 8 AM, or you can trigger a pipeline ad-hoc via
              Discord.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 text-center">
      <div className="text-2xl font-bold text-zinc-100">{value}</div>
      <div className="text-xs text-zinc-500 mt-1">{label}</div>
    </div>
  );
}
