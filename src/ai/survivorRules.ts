export type Decision = "APPROVED" | "REJECTED" | "MANUAL_REVIEW";

export type SurvivorInput = {
  name: string;
  age: number;
  previousProfession: string;
  hasBite: boolean;
  hasFever: boolean;
  isInjured: boolean;
  physicalCondition: "BAJA" | "MEDIA" | "ALTA";
  skills: string[];
};

export type EvaluationResult = {
  decision: Decision;
  riskLevel: "BAJO" | "MEDIO" | "ALTO";
  appliedRules: string[];
};

export function evaluateSurvivor(input: SurvivorInput): EvaluationResult {
  const appliedRules: string[] = [];

  if (input.hasBite) {
    appliedRules.push("La persona presenta una mordida.");
    return { decision: "REJECTED", riskLevel: "ALTO", appliedRules };
  }

  if (input.hasFever) {
    appliedRules.push("La persona presenta fiebre y requiere observación.");
    return { decision: "MANUAL_REVIEW", riskLevel: "MEDIO", appliedRules };
  }

  if (input.isInjured) {
    appliedRules.push("La persona está herida y requiere valoración médica.");
    return { decision: "MANUAL_REVIEW", riskLevel: "MEDIO", appliedRules };
  }

  appliedRules.push("La persona no presenta mordidas, fiebre ni heridas graves.");
  return { decision: "APPROVED", riskLevel: "BAJO", appliedRules };
}