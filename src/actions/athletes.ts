"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type CreateAthleteState = {
  error?: string;
  success?: boolean;
};

function collectPersonalRecords(formData: FormData) {
  const count = Number(formData.get("pr_count") ?? 0);
  const records: { event: string; value: string; unit: string | null }[] = [];

  for (let i = 0; i < count; i++) {
    const event = String(formData.get(`pr_${i}_event`) ?? "").trim();
    const value = String(formData.get(`pr_${i}_value`) ?? "").trim();
    const unitRaw = String(formData.get(`pr_${i}_unit`) ?? "").trim();
    if (!event && !value) continue;
    if (!event || !value) {
      throw new Error("Cada PR debe tener disciplina/evento y marca.");
    }
    records.push({ event, value, unit: unitRaw || null });
  }

  return records;
}

export async function createAthlete(
  _prev: CreateAthleteState,
  formData: FormData,
): Promise<CreateAthleteState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const dobRaw = String(formData.get("dateOfBirth") ?? "").trim();

  if (!firstName || !lastName || !dobRaw) {
    return { error: "Nombre, apellido y fecha de nacimiento son obligatorios." };
  }

  const dateOfBirth = new Date(dobRaw);
  if (Number.isNaN(dateOfBirth.getTime())) {
    return { error: "Fecha de nacimiento no válida." };
  }

  const competitionTrack = String(formData.get("competitionTrack") ?? "").trim();
  if (competitionTrack !== "federated" && competitionTrack !== "novice") {
    return { error: "Indica si compite en liga (federado) o es novato." };
  }
  const isFederated = competitionTrack === "federated";

  let personalRecords;
  try {
    personalRecords = collectPersonalRecords(formData);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Error en los PR." };
  }

  try {
    await prisma.athlete.create({
      data: {
        firstName,
        lastName,
        dateOfBirth,
        isFederated,
        personalRecords:
          personalRecords.length > 0
            ? { create: personalRecords }
            : undefined,
      },
    });
  } catch {
    return { error: "No se pudo guardar el deportista. Revisa la conexión a la base de datos." };
  }

  revalidatePath("/atletas");
  return { success: true };
}

export type UpdateCompetitionState = {
  error?: string;
  success?: boolean;
};

export async function updateAthleteCompetition(
  athleteId: string,
  _prev: UpdateCompetitionState,
  formData: FormData,
): Promise<UpdateCompetitionState> {
  const id = athleteId.trim();
  if (!id) {
    return { error: "Deportista no válido." };
  }

  const competitionTrack = String(formData.get("competitionTrack") ?? "").trim();
  if (competitionTrack !== "federated" && competitionTrack !== "novice") {
    return { error: "Selecciona liga (federado) o novato." };
  }

  try {
    await prisma.athlete.update({
      where: { id },
      data: { isFederated: competitionTrack === "federated" },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2025") {
        return { error: "Deportista no encontrado." };
      }
      return {
        error: `Error de base de datos (${e.code}). Si acabas de añadir el campo, ejecuta: npx prisma db push`,
      };
    }
    return {
      error:
        "No se pudo conectar con la base de datos. Comprueba que PostgreSQL esté en marcha y DATABASE_URL en .env.",
    };
  }

  revalidatePath(`/atletas/${id}`);
  revalidatePath("/atletas");
  return { success: true };
}

export type UpdateDateOfBirthResult = {
  error?: string;
  success?: boolean;
};

export async function updateAthleteDateOfBirth(
  athleteId: string,
  dateYmd: string,
): Promise<UpdateDateOfBirthResult> {
  const id = athleteId.trim();
  if (!id) {
    return { error: "Deportista no válido." };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateYmd)) {
    return { error: "Fecha no válida." };
  }

  const [y, m, d] = dateYmd.split("-").map(Number);
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) {
    return { error: "Fecha no válida." };
  }

  const dateOfBirth = new Date(y, m - 1, d);
  if (
    dateOfBirth.getFullYear() !== y ||
    dateOfBirth.getMonth() !== m - 1 ||
    dateOfBirth.getDate() !== d
  ) {
    return { error: "Fecha no válida." };
  }

  const endToday = new Date();
  endToday.setHours(23, 59, 59, 999);
  if (dateOfBirth > endToday) {
    return { error: "La fecha de nacimiento no puede ser futura." };
  }

  try {
    await prisma.athlete.update({
      where: { id },
      data: { dateOfBirth },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2025") {
        return { error: "Deportista no encontrado." };
      }
      return { error: `Error de base de datos (${e.code}).` };
    }
    return { error: "No se pudo guardar la fecha." };
  }

  revalidatePath(`/atletas/${id}`);
  revalidatePath("/atletas");
  return { success: true };
}
