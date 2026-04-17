/**
 * Categorías según edad cumplida el **1 de julio** del año de temporada.
 * Liga (federado) vs novato a partir de los 7 años; 4–6 sin distinción; &lt;4 sin categoría.
 */

export type AthleteCategoryTrack = "none" | "liga" | "novato";

export type AthleteCategoryInfo = {
  /** Año de referencia (1 de julio de este año). */
  seasonYear: number;
  /** Edad cumplida el 1 de julio de `seasonYear`. */
  ageOnJulyFirst: number;
  track: AthleteCategoryTrack;
  /** Texto de la categoría deportiva. */
  categoryLabel: string;
  /** Liga (federado) / Novato / no aplica. */
  trackLabel: string;
};

/** Edad cumplida el 1 de julio de `seasonYear` (fecha local). */
export function ageOnJulyFirst(dateOfBirth: Date, seasonYear: number): number {
  const july1 = new Date(seasonYear, 6, 1);
  let age = seasonYear - dateOfBirth.getFullYear();
  const birthdayThatYear = new Date(
    seasonYear,
    dateOfBirth.getMonth(),
    dateOfBirth.getDate(),
  );
  if (birthdayThatYear > july1) {
    age -= 1;
  }
  return age;
}

function ligaCategoryLabel(age: number): string {
  if (age >= 18) return "Mayores (18+)";
  if (age >= 15) return "Juvenil (15–16–17)";
  if (age === 14) return "Prejuvenil (14)";
  if (age === 13) return "Junior (13)";
  if (age >= 11) return "Transición (11–12)";
  if (age >= 9) return "Mini infantil (9–10)";
  if (age >= 7) return "Mini (7–8)";
  if (age >= 4) return "Escuela (4–5–6)";
  return "Sin categoría";
}

function novatoCategoryLabel(age: number): string {
  if (age >= 14) return "Abierta (14+ novatas)";
  if (age >= 11) return "Salpicón (11–12–13 novatas)";
  if (age >= 7) return "Escuela avanzada (7–8–9–10 novatas)";
  return "Sin categoría";
}

/**
 * `seasonYear` por defecto: año actual del calendario (1 de julio de ese año).
 */
export function getAthleteCategoryInfo(
  dateOfBirth: Date,
  isFederated: boolean,
  seasonYear: number = new Date().getFullYear(),
): AthleteCategoryInfo {
  const ageOnJuly = ageOnJulyFirst(dateOfBirth, seasonYear);

  if (ageOnJuly < 4) {
    return {
      seasonYear,
      ageOnJulyFirst: ageOnJuly,
      track: "none",
      categoryLabel: "Sin categoría",
      trackLabel: "—",
    };
  }

  if (ageOnJuly <= 6) {
    return {
      seasonYear,
      ageOnJulyFirst: ageOnJuly,
      track: "none",
      categoryLabel: "Escuela (4–5–6)",
      trackLabel: "No aplica liga / novato",
    };
  }

  if (isFederated) {
    return {
      seasonYear,
      ageOnJulyFirst: ageOnJuly,
      track: "liga",
      categoryLabel: ligaCategoryLabel(ageOnJuly),
      trackLabel: "Liga (federado)",
    };
  }

  return {
    seasonYear,
    ageOnJulyFirst: ageOnJuly,
    track: "novato",
    categoryLabel: novatoCategoryLabel(ageOnJuly),
    trackLabel: "Novato",
  };
}
