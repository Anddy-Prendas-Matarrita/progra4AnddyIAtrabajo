import { EvaluationResult, SurvivorInput } from "./survivorRules";
import { CampRole } from "./roleAssigner";

export function generateExplanation(
  input: SurvivorInput,
  evaluation: EvaluationResult,
  assignedRole: CampRole
): string {
  return `
Resultado de evaluación para: ${input.name}

Decisión sugerida: ${evaluation.decision}
Nivel de riesgo: ${evaluation.riskLevel}
Rol recomendado: ${assignedRole}

Reglas aplicadas:
${evaluation.appliedRules.map(rule => `- ${rule}`).join("\n")}

Explicación:
La decisión fue tomada a partir de los datos registrados sobre la persona.
El sistema revisó señales de riesgo como mordidas, fiebre o heridas.
También analizó la profesión anterior y las habilidades registradas para sugerir
un rol útil dentro del campamento.

Esta decisión debe ser revisada por un usuario autorizado antes de ser definitiva.
  `.trim();
}