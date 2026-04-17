"use client";

import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useEffect, useId, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";

import "react-day-picker/style.css";

type Props = {
  name?: string;
  id?: string;
  /** Valor inicial (edición). */
  initialDate?: Date;
  /** Tras elegir día en el calendario. */
  onSelectDate?: (date: Date) => void;
  disabled?: boolean;
};

function startOfToday(): Date {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
}

export function BirthDateField({
  name = "dateOfBirth",
  id,
  initialDate,
  onSelectDate,
  disabled = false,
}: Props) {
  const autoId = useId();
  const fieldId = id ?? `birth-${autoId}`;
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date | undefined>(initialDate);
  const containerRef = useRef<HTMLDivElement>(null);

  const initialTime = initialDate?.getTime();
  useEffect(() => {
    setSelected(initialDate);
  }, [initialTime, initialDate]);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  const today = startOfToday();
  const yyyyMmDd = selected ? format(selected, "yyyy-MM-dd") : "";

  return (
    <div ref={containerRef} className="relative sm:max-w-xs">
      <label
        htmlFor={fieldId}
        className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Fecha de nacimiento
      </label>
      <input type="hidden" name={name} value={yyyyMmDd} required={!onSelectDate} />
      <button
        id={fieldId}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border border-zinc-300 bg-white px-3 py-2 text-left text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <span className={selected ? "" : "text-zinc-400"}>
          {selected
            ? format(selected, "d 'de' MMMM 'de' yyyy", { locale: es })
            : "Elegir en el calendario…"}
        </span>
        <span className="text-zinc-400" aria-hidden>
          ▾
        </span>
      </button>

      {open ? (
        <div
          className="absolute left-0 top-full z-50 mt-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
          role="dialog"
          aria-label="Calendario fecha de nacimiento"
        >
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={(d) => {
              setSelected(d);
              setOpen(false);
              if (d) onSelectDate?.(d);
            }}
            locale={es}
            captionLayout="dropdown-years"
            startMonth={new Date(1920, 0)}
            endMonth={today}
            disabled={{ after: today }}
            defaultMonth={selected ?? new Date(today.getFullYear() - 20, today.getMonth())}
            classNames={{
              root: "rdp-root",
              month_caption: "mb-2 flex justify-center gap-2 font-medium text-zinc-900 dark:text-zinc-100",
              weekdays: "flex gap-1",
              weekday: "w-9 text-center text-xs text-zinc-500 dark:text-zinc-400",
              week: "mt-1 flex gap-1",
              day: "flex h-9 w-9 items-center justify-center rounded-md text-sm",
              day_button:
                "h-9 w-9 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 data-[selected=true]:bg-zinc-900 data-[selected=true]:text-white dark:data-[selected=true]:bg-zinc-100 dark:data-[selected=true]:text-zinc-900",
              selected: "font-semibold",
              disabled: "opacity-40",
              today: "font-semibold text-zinc-600 dark:text-zinc-300",
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
