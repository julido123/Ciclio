import { differenceInYears } from "date-fns";
import Link from "next/link";

import { AddAthleteModal } from "@/components/athletes/add-athlete-modal";
import { getAthleteCategoryInfo } from "@/lib/athlete-category";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AtletasPage() {
  const athletes = await prisma.athlete.findMany({
    orderBy: { createdAt: "desc" },
    include: { personalRecords: true },
  });

  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-8 lg:px-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Deportistas
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Lista de deportistas y marcas personales (PR).
          </p>
        </div>
        <AddAthleteModal />
      </header>

      <section className="space-y-4">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Registrados ({athletes.length})
        </h2>
        {athletes.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Aún no hay deportistas. Usa{" "}
            <span className="font-medium">Crear deportista</span> para añadir el
            primero.
          </p>
        ) : (
            <ul className="space-y-3">
              {athletes.map((a) => {
                const cat = getAthleteCategoryInfo(a.dateOfBirth, a.isFederated);
                const ageYears = differenceInYears(new Date(), a.dateOfBirth);
                const ageLabel =
                  ageYears === 1 ? "1 año" : `${ageYears} años`;
                return (
                  <li key={a.id}>
                    <Link
                      href={`/atletas/${a.id}`}
                      className="group block rounded-xl border border-zinc-200 bg-white px-4 py-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50 sm:px-5 sm:py-4 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
                    >
                      <p className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {a.firstName} {a.lastName}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                        <span className="shrink-0 text-zinc-500 dark:text-zinc-400">
                          Nac.{" "}
                          {a.dateOfBirth.toLocaleDateString("es", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span
                          className="hidden h-3 w-px shrink-0 bg-zinc-200 sm:block dark:bg-zinc-700"
                          aria-hidden
                        />
                        <span className="shrink-0 text-zinc-500 dark:text-zinc-400">
                          {ageLabel}
                        </span>
                        <span
                          className="hidden h-3 w-px shrink-0 bg-zinc-200 sm:block dark:bg-zinc-700"
                          aria-hidden
                        />
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">
                          {cat.categoryLabel}
                        </span>
                        <span
                          className="hidden h-3 w-px shrink-0 bg-zinc-200 sm:block dark:bg-zinc-700"
                          aria-hidden
                        />
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {cat.trackLabel}
                        </span>
                        <span className="ml-auto shrink-0 text-xs font-medium text-zinc-500 transition-colors group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200 sm:text-sm">
                          Ver ficha →
                        </span>
                      </div>
                      {a.personalRecords.length > 0 ? (
                        <ul className="mt-4 space-y-1 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                          {a.personalRecords.map((pr) => (
                            <li
                              key={pr.id}
                              className="text-sm text-zinc-700 dark:text-zinc-300"
                            >
                              <span className="font-medium">{pr.event}</span>:{" "}
                              {pr.value}
                              {pr.unit ? ` ${pr.unit}` : ""}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
      </section>
    </div>
  );
}
