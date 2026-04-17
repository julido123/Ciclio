"use client";

import { useActionState, useEffect, useRef, useState } from "react";

import {
  createAthlete,
  type CreateAthleteState,
} from "@/actions/athletes";
import { BirthDateField } from "@/components/athletes/birth-date-field";

type PrRow = { id: string };

const initialState: CreateAthleteState = {};

type Props = {
  /** Sin borde propio ni título: para usar dentro del modal */
  embedded?: boolean;
  onSuccess?: () => void;
};

export function CreateAthleteForm({ embedded = false, onSuccess }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  const [rows, setRows] = useState<PrRow[]>([]);
  const [birthPickerKey, setBirthPickerKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    createAthlete,
    initialState,
  );

  useEffect(() => {
    if (!state.success) return;
    formRef.current?.reset();
    setRows([]);
    setBirthPickerKey((k) => k + 1);
    onSuccessRef.current?.();
  }, [state.success]);

  function addPrRow() {
    setRows((r) => [...r, { id: crypto.randomUUID() }]);
  }

  function removePrRow(id: string) {
    setRows((r) => r.filter((row) => row.id !== id));
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      className={
        embedded
          ? "space-y-6"
          : "space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      }
    >
      {!embedded ? (
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Nuevo deportista
        </h2>
      ) : null}

      <input type="hidden" name="pr_count" value={rows.length} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="firstName"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Nombre
          </label>
          <input
            id="firstName"
            name="firstName"
            required
            autoComplete="given-name"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 placeholder:text-zinc-400 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100"
            placeholder="Nombre"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="lastName"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Apellido
          </label>
          <input
            id="lastName"
            name="lastName"
            required
            autoComplete="family-name"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 placeholder:text-zinc-400 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100"
            placeholder="Apellido"
          />
        </div>
      </div>

      <BirthDateField key={birthPickerKey} />

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Competición
        </legend>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Categoría calculada con edad al 1 de julio; rama liga o novato desde los
          7 años.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
            <input
              type="radio"
              name="competitionTrack"
              value="federated"
              required
              className="h-4 w-4 border-zinc-300 text-zinc-900"
            />
            Liga (federado)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
            <input
              type="radio"
              name="competitionTrack"
              value="novice"
              className="h-4 w-4 border-zinc-300 text-zinc-900"
            />
            Novato
          </label>
        </div>
      </fieldset>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Marcas personales (PR)
          </span>
          <button
            type="button"
            onClick={addPrRow}
            className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            Añadir PR
          </button>
        </div>
        {rows.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Opcional. Puedes añadir disciplina, marca y unidad (por ejemplo: 100 m
            planos, 10,85, s).
          </p>
        ) : (
          <ul className="space-y-3">
            {rows.map((row, index) => (
              <li
                key={row.id}
                className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-700 sm:flex-row sm:flex-wrap sm:items-end"
              >
                <div className="min-w-[140px] flex-1 space-y-1">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Disciplina / evento
                  </label>
                  <input
                    name={`pr_${index}_event`}
                    className="w-full rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-950"
                    placeholder="Ej. 5 km, Sentadilla 1RM"
                  />
                </div>
                <div className="w-28 space-y-1">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Marca
                  </label>
                  <input
                    name={`pr_${index}_value`}
                    className="w-full rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-950"
                    placeholder="18:40"
                  />
                </div>
                <div className="w-24 space-y-1">
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Unidad
                  </label>
                  <input
                    name={`pr_${index}_unit`}
                    className="w-full rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-950"
                    placeholder="min, kg…"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removePrRow(row.id)}
                  className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {state.error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.success && !embedded ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400">
          Deportista guardado correctamente.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isPending ? "Guardando…" : "Guardar deportista"}
      </button>
    </form>
  );
}
