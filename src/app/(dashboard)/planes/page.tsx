import { PlanCycleActions } from "@/components/planes/plan-cycle-actions";

export default function PlanesPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-8 lg:px-10">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Planes de entrenamiento
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Organiza macrociclos, mesociclos y microciclos.
        </p>
      </header>

      <PlanCycleActions />
    </div>
  );
}
