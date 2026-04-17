"use client";

import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

import { updateAthleteDateOfBirth } from "@/actions/athletes";
import { BirthDateField } from "@/components/athletes/birth-date-field";

type Props = {
  athleteId: string;
  /** ISO string desde el servidor */
  dateOfBirthIso: string;
};

export function AthleteBirthDateEditor({ athleteId, dateOfBirthIso }: Props) {
  const router = useRouter();
  const initialDate = useMemo(
    () => new Date(dateOfBirthIso),
    [dateOfBirthIso],
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSelectDate(date: Date) {
    setError(null);
    const ymd = format(date, "yyyy-MM-dd");
    startTransition(async () => {
      const result = await updateAthleteDateOfBirth(athleteId, ymd);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="space-y-2">
      <BirthDateField
        initialDate={initialDate}
        onSelectDate={handleSelectDate}
        disabled={pending}
      />
      {pending ? (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Guardando…</p>
      ) : null}
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
