import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, LogOut } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import AdminNavigation from "./AdminNavigation";
import styles from "./admin.module.css";

export const metadata: Metadata = { title: "Nomo Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/nomo");

  return (
    <div className={`${styles.shell} min-h-screen lg:grid lg:grid-cols-[232px_minmax(0,1fr)]`}>
      <aside className="border-b border-white/10 bg-[#101113] lg:border-r lg:border-b-0">
        <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:sticky lg:top-0 lg:min-h-screen lg:gap-10 lg:px-5 lg:py-8">
          <Link href="/nomo/dashboard" className="inline-flex w-fit items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-accent text-lg font-black tracking-tighter text-[#171e0d]">W</span>
            <span><span className="block text-base font-bold tracking-tight">WebsiteWalae</span><span className="block text-xs text-brand-text-secondary">Nomo admin</span></span>
          </Link>
          <AdminNavigation />
          <Link href="/" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-xl px-3 py-3 text-sm text-brand-text-secondary hover:bg-white/5 hover:text-white lg:mt-auto lg:flex">
            <ArrowUpRight className="size-4" /> View website
          </Link>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex min-h-16 items-center justify-between gap-3 border-b border-white/10 px-4 sm:px-8">
          <span className="shrink-0 text-sm font-semibold">Workspace</span>
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <span className="hidden truncate text-sm text-brand-text-secondary sm:block">{session.user.email}</span>
            <form action="/auth/logout" method="post">
              <button className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/5" type="submit">
                <LogOut className="size-3.5" /> Sign out
              </button>
            </form>
          </div>
        </div>
        <div id="admin-content">{children}</div>
      </div>
    </div>
  );
}
