"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/atletas", label: "Deportistas" },
  { href: "/planes", label: "Planes de entrenamiento" },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-4 py-5 dark:border-zinc-800">
        <Link
          href="/atletas"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Ciclio
        </Link>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Entrenamiento estructurado
        </p>
      </div>
      <nav className="flex flex-col gap-0.5 p-2">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-50"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
