import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ArrowUpRight, FileText, Globe, MessageSquare, Package, Plus } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import styles from "./admin.module.css";

const dashboard = "/nomo/dashboard";
const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/nomo");

  const [articles, published, enquiries, packages, latest] = await Promise.all([
    supabase.from("articles").select("id", { count: "exact", head: true }),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("queries").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("packages").select("id", { count: "exact", head: true }).eq("active", true),
    supabase.from("articles").select("id,title,published,created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats = [
    { label: "Total articles", value: articles.count, href: "/articles", icon: FileText, tint: "bg-violet-400/10 text-violet-300" },
    { label: "Published articles", value: published.count, href: "/articles?filter=published", icon: Globe, tint: "bg-brand-accent/10 text-brand-accent" },
    { label: "New queries", value: enquiries.count, href: "/queries", icon: MessageSquare, tint: "bg-sky-400/10 text-sky-300" },
    { label: "Active packages", value: packages.count, href: "/pricing", icon: Package, tint: "bg-amber-400/10 text-amber-300" },
  ];

  const actions = [
    { title: "Review queries", description: "Read and track incoming enquiries", href: "/queries", icon: MessageSquare },
    { title: "Manage articles", description: "Edit drafts and publish updates", href: "/articles", icon: FileText },
    { title: "Manage pricing", description: "Edit packages and availability", href: "/pricing", icon: Package },
  ];

  return (
    <div className="mx-auto max-w-[1440px] space-y-7 p-4 sm:p-8 lg:p-10">
      <header className={`${styles.hero} relative flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#48523a] p-6 sm:p-9 xl:flex-row xl:items-end`}>
        <div>
          <p className="mb-2 text-sm font-semibold text-brand-accent">{dateFormat.format(new Date())}</p>
          <h1 className="text-4xl font-bold tracking-[-0.05em] sm:text-5xl">Dashboard overview</h1>
          <p className="mt-3 text-sm text-[#ccd2c6] sm:text-base">Manage website content, incoming enquiries and service packages.</p>
        </div>
        <Link href={dashboard + "/articles/create"} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-accent px-4 py-2.5 text-sm font-bold text-[#171e0d] hover:bg-[#d6ff77]">
          <Plus className="size-4" /> New article
        </Link>
      </header>

      <section aria-label="Website statistics" className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
        {stats.map(({ label, value, href, icon: Icon, tint }) => (
          <Link key={label} href={dashboard + href} className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-white/10 bg-[#1a1c20] p-4 transition-colors hover:border-white/25 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className={`grid size-9 place-items-center rounded-xl ${tint}`}><Icon className="size-4" /></span>
              <ArrowUpRight className="size-4 text-brand-text-muted group-hover:text-white" />
            </div>
            <div>
              <p className="text-3xl font-semibold tabular-nums tracking-tight" title={value === null ? "Count unavailable" : undefined}>{value ?? "—"}</p>
              <p className="mt-1 text-xs font-medium text-brand-text-secondary sm:text-sm">{label}</p>
            </div>
          </Link>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1c20]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <h2 className="text-lg font-semibold tracking-tight">Recent articles</h2>
            <Link href={dashboard + "/articles"} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline">View all <ArrowRight className="size-3.5" /></Link>
          </div>
          {latest.data?.length ? (
            <ul className="divide-y divide-white/10">
              {latest.data.map((article) => (
                <li key={article.id}>
                  <Link href={dashboard + "/articles/" + article.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/5">
                    <FileText className="size-4 shrink-0 text-brand-text-muted" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold" title={article.title}>{article.title}</p>
                      {article.created_at && <time dateTime={article.created_at} className="mt-0.5 block text-xs text-brand-text-secondary">{dateFormat.format(new Date(article.created_at))}</time>}
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${article.published ? "bg-brand-accent/10 text-brand-accent" : "bg-white/10 text-brand-text-secondary"}`}>
                      {article.published ? "Published" : "Draft"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="px-5 py-8 text-sm text-brand-text-secondary">{latest.error ? "Could not load recent articles." : "No articles yet."}</p>}
        </section>
        <section className="rounded-2xl border border-white/10 bg-[#1a1c20] p-5">
          <h2 className="text-lg font-semibold tracking-tight">Quick actions</h2>
          <div className="mt-4 grid gap-2">
            {actions.map(({ title, description, href, icon: Icon }) => (
              <Link key={href} href={dashboard + href} className="group flex items-center gap-3 rounded-xl border border-white/10 px-3 py-3 hover:bg-white/5">
                <Icon className="size-4 shrink-0 text-brand-accent" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-0.5 text-xs text-brand-text-secondary">{description}</p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-brand-text-muted group-hover:text-white" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
