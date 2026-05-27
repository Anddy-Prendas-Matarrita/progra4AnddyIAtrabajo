import { SurvivorInput, evaluateSurvivor } from "./survivorRules";
import { assignCampRole } from "./roleAssigner";
import { generateExplanation } from "./explanationGenerator";

export function analyzeSurvivor(input: SurvivorInput) {
  const evaluation = evaluateSurvivor(input);
  const assignedRole = assignCampRole(input);
  const explanation = generateExplanation(input, evaluation, assignedRole);

  return {
    survivorName: input.name,
    decision: evaluation.decision,
    riskLevel: evaluation.riskLevel,
    assignedRole,
    appliedRules: evaluation.appliedRules,
    explanation,
    requiresHumanReview: evaluation.decision !== "APPROVED"
  };
}