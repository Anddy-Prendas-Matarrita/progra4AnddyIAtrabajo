import { SurvivorInput } from "./survivorRules";

export type CampRole =
  | "MEDICO"
  | "GUARDIA"
  | "EXPLORADOR"
  | "COCINERO"
  | "MECANICO"
  | "RECOLECTOR";

export function assignCampRole(input: SurvivorInput): CampRole {
  const profession = input.previousProfession.toLowerCase();
  const skills = input.skills.map(skill => skill.toLowerCase());

  if (
    profession.includes("medico") ||
    profession.includes("enfermero") ||
    skills.includes("primeros auxilios") ||
    skills.includes("atención médica")
  ) {
    return "MEDICO";
  }

  if (
    profession.includes("policia") ||
    profession.includes("militar") ||
    skills.includes("defensa")
  ) {
    return "GUARDIA";
  }

  if (input.physicalCondition === "ALTA" && skills.includes("orientación")) {
    return "EXPLORADOR";
  }

  if (profession.includes("mecanico") || skills.includes("reparación")) {
    return "MECANICO";
  }

  if (profession.includes("cocinero") || skills.includes("cocina")) {
    return "COCINERO";
  }

  return "RECOLECTOR";
}