"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, MessageSquare, Package } from "lucide-react";

const routes = [
  { label: "Overview", path: "/nomo/dashboard", icon: LayoutDashboard },
  { label: "Queries", path: "/nomo/dashboard/queries", icon: MessageSquare },
  { label: "Articles", path: "/nomo/dashboard/articles", icon: FileText },
  { label: "Pricing", path: "/nomo/dashboard/pricing", icon: Package },
];

export default function AdminNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin navigation" className="grid grid-cols-4 gap-1 lg:grid-cols-1 lg:gap-2">
      {routes.map(({ label, path, icon: Icon }) => {
        const active = pathname === path || (path !== routes[0].path && pathname.startsWith(path + "/"));
        return (
          <Link key={path} href={path} aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm lg:justify-start ${
              active ? "border-brand-accent/20 bg-brand-accent/10 text-brand-accent" : "border-transparent text-brand-text-secondary hover:bg-white/5 hover:text-white"
            }`}>
            <Icon className="hidden size-4 shrink-0 sm:block" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
