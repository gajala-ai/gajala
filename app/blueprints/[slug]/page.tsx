import { getBlueprint, getBlueprints } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";

export const revalidate = 120;

export async function generateStaticParams() {
  try {
    const data = await getBlueprints();
    return data.blueprints.map((bp) => ({ slug: bp.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${slug.replace(/-/g, " ")} — Gajala Blueprint` };
}

export default async function BlueprintDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let data: Record<string, unknown>;
  try {
    data = await getBlueprint(slug);
  } catch {
    return (
      <div className="mx-auto max-w-4xl px-6 py-10">
        <p className="text-zinc-500">Blueprint not found.</p>
      </div>
    );
  }

  if (data.type === "markdown") {
    return (
      <div className="mx-auto max-w-4xl px-6 py-10 space-y-6">
        <Link
          href="/blueprints"
          className="text-sm text-amber-400 hover:text-amber-300"
        >
          &larr; All Blueprints
        </Link>
        <h1 className="text-3xl font-bold text-zinc-100">
          {slug.replace(/-/g, " ")}
        </h1>
        <div className="prose prose-invert max-w-none rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
          <pre className="whitespace-pre-wrap text-sm text-zinc-300 font-mono">
            {String(data.content)}
          </pre>
        </div>
      </div>
    );
  }

  const sections = (data.sections || {}) as Record<string, unknown>;
  const overview = (sections["01_project_overview"] || {}) as Record<string, string>;
  const gateStatus = (data.gate_status as string) || "unknown";

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 space-y-8">
      <Link
        href="/blueprints"
        className="text-sm text-amber-400 hover:text-amber-300"
      >
        &larr; All Blueprints
      </Link>

      <header className="space-y-3">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-zinc-100">
            {overview.name || (data.project as string) || slug}
          </h1>
          <StatusBadge status={gateStatus === "PASS" ? "approved" : "in_review"} />
        </div>
        {overview.tagline && (
          <p className="text-lg text-zinc-400">{overview.tagline}</p>
        )}
        {overview.problem_statement && (
          <p className="text-sm text-zinc-500">{overview.problem_statement}</p>
        )}
      </header>

      <div className="space-y-6">
        {Object.entries(sections).map(([key, val]) => (
          <section
            key={key}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
          >
            <h2 className="text-lg font-bold text-zinc-200 mb-4">
              {key
                .replace(/^\d+_/, "")
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase())}
            </h2>
            <pre className="text-sm text-zinc-400 whitespace-pre-wrap font-mono overflow-x-auto">
              {typeof val === "string" ? val : JSON.stringify(val, null, 2)}
            </pre>
          </section>
        ))}
      </div>

      {!sections || Object.keys(sections).length === 0 && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
          <pre className="text-sm text-zinc-400 whitespace-pre-wrap font-mono overflow-x-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
