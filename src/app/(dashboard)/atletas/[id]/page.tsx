import { differenceInYears } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AthleteBirthDateEditor } from "@/components/athletes/athlete-birth-date-editor";
import { AthleteCompetitionEditor } from "@/components/athletes/athlete-competition-editor";
import { getAthleteCategoryInfo } from "@/lib/athlete-category";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AthleteDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const athlete = await prisma.athlete.findUnique({
    where: { id },
    include: { personalRecords: true },
  });

  if (!athlete) {
    notFound();
  }

  const ageYears = differenceInYears(new Date(), athlete.dateOfBirth);
  const ageLabel = ageYears === 1 ? "1 año" : `${ageYears} años`;

  const category = getAthleteCategoryInfo(
    athlete.dateOfBirth,
    athlete.isFederated,
  );

  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-8 lg:px-10">
      <div>
        <Link
          href="/atletas"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          ← Volver a deportistas
        </Link>
      </div>

      <header className="space-y-6 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {athlete.firstName} {athlete.lastName}
        </h1>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-6">
          <div className="grid gap-8 md:grid-cols-2 md:gap-0">
            <div className="min-w-0 space-y-3 md:pr-8">
              <AthleteBirthDateEditor
                athleteId={athlete.id}
                dateOfBirthIso={athlete.dateOfBirth.toISOString()}
              />
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Edad: {ageLabel}
              </p>
            </div>

            <div className="min-w-0 space-y-4 border-zinc-200 max-md:border-t max-md:pt-8 dark:border-zinc-700 md:border-l md:pl-8 md:pt-0">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Categoría
                </p>
                <p className="mt-1 text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  {category.categoryLabel}
                </p>
              </div>
              <AthleteCompetitionEditor
                key={`${athlete.id}-${athlete.isFederated}`}
                athleteId={athlete.id}
                isFederated={athlete.isFederated}
                embedded
              />
            </div>
          </div>
        </div>
      </header>

      <section>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Marcas personales
        </h2>
        {athlete.personalRecords.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            No hay PR registrados.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {athlete.personalRecords.map((pr) => (
              <li
                key={pr.id}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="font-medium text-zinc-900 dark:text-zinc-50">
                  {pr.event}
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {": "}
                  {pr.value}
                  {pr.unit ? ` ${pr.unit}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
