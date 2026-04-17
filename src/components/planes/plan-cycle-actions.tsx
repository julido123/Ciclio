"use client";

import { useState } from "react";

const cycles = [
  {
    type: "macrocycle" as const,
    title: "Macrociclo",
    description: "Visión anual o de larga duración del plan.",
  },
  {
    type: "mesocycle" as const,
    title: "Mesociclo",
    description: "Bloque intermedio (varias semanas) con un foco claro.",
  },
  {
    type: "microcycle" as const,
    title: "Microciclo",
    description: "Semana o unidad corta de carga y recuperación.",
  },
];

export function PlanCycleActions() {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Elige el tipo de ciclo que quieres crear. La creación detallada llegará en
        una siguiente iteración.
      </p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {cycles.map((c) => (
          <li key={c.type}>
            <button
              type="button"
              onClick={() =>
                setMessage(
                  `«${c.title}»: la creación de este tipo de plan estará disponible pronto.`,
                )
              }
              className="flex h-full w-full flex-col rounded-xl border border-zinc-200 bg-white p-5 text-left shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/80"
            >
              <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                {c.title}
              </span>
              <span className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {c.description}
              </span>
              <span className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                Clic para crear →
              </span>
            </button>
          </li>
        ))}
      </ul>
      {message ? (
        <p
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100"
          role="status"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
