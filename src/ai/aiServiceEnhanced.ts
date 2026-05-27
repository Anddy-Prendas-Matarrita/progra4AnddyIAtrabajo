import { SurvivorInput, evaluateSurvivor } from "./survivorRules";
import { assignCampRole } from "./roleAssigner";
import { generateExplanation } from "./explanationGenerator";
import { generateEnhancedExplanation } from "./enhancedExplanationGenerator";
import { isOllamaAvailable } from "./localAiClient";

export async function analyzeSurvivorEnhanced(input: SurvivorInput) {
  const evaluation = evaluateSurvivor(input);
  const assignedRole = assignCampRole(input);

  const ollamaReady = await isOllamaAvailable();

  const explanation = ollamaReady
    ? await generateEnhancedExplanation(input, evaluation, assignedRole)
    : generateExplanation(input, evaluation, assignedRole);

  return {
    survivorName: input.name,
    decision: evaluation.decision,
    riskLevel: evaluation.riskLevel,
    assignedRole,
    appliedRules: evaluation.appliedRules,
    explanation,
    requiresHumanReview: evaluation.decision !== "APPROVED",
    enhancedByAI: ollamaReady
  };
}