"use client";

import { useActionState, useRef } from "react";

import {
  updateAthleteCompetition,
  type UpdateCompetitionState,
} from "@/actions/athletes";

const initial: UpdateCompetitionState = {};

type Props = {
  athleteId: string;
  isFederated: boolean;
  /** Sin separador superior: dentro de una misma tarjeta que categoría */
  embedded?: boolean;
};

export function AthleteCompetitionEditor({
  athleteId,
  isFederated,
  embedded = false,
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    updateAthleteCompetition.bind(null, athleteId),
    initial,
  );

  function submitOnChange() {
    formRef.current?.requestSubmit();
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      className={
        embedded
          ? "space-y-3"
          : "mt-4 space-y-3 border-t border-zinc-200 pt-4 dark:border-zinc-700"
      }
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Competición
        </p>
        {pending ? (
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Guardando…</span>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
          <input
            type="radio"
            name="competitionTrack"
            value="federated"
            defaultChecked={isFederated}
            disabled={pending}
            onChange={submitOnChange}
            className="h-4 w-4 border-zinc-300 text-zinc-900 disabled:opacity-50"
          />
          Liga (federado)
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
          <input
            type="radio"
            name="competitionTrack"
            value="novice"
            defaultChecked={!isFederated}
            disabled={pending}
            onChange={submitOnChange}
            className="h-4 w-4 border-zinc-300 text-zinc-900 disabled:opacity-50"
          />
          Novato
        </label>
      </div>
      {state.error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
