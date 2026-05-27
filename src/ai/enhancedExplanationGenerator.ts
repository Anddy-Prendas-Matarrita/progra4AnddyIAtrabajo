import { EvaluationResult, SurvivorInput } from "./survivorRules";
import { CampRole } from "./roleAssigner";
import { askLocalModel } from "./localAiClient";

export async function generateEnhancedExplanation(
  input: SurvivorInput,
  evaluation: EvaluationResult,
  assignedRole: CampRole
): Promise<string> {
  const prompt = `
Eres un asistente de seguridad en un campamento de supervivencia zombie.
Redacta una explicación breve y directa (máximo 4 oraciones) para un
guardia o administrador del campamento sobre la evaluación de ingreso
de la persona llamada ${input.name}.

Datos del análisis:
- Decisión del sistema: ${evaluation.decision}
- Nivel de riesgo: ${evaluation.riskLevel}
- Profesión previa: ${input.previousProfession}
- Condición física: ${input.physicalCondition}
- Presenta mordida: ${input.hasBite ? "SÍ" : "NO"}
- Presenta fiebre: ${input.hasFever ? "SÍ" : "NO"}
- Está herido: ${input.isInjured ? "SÍ" : "NO"}
- Habilidades: ${input.skills.join(", ")}
- Rol sugerido dentro del campamento: ${assignedRole}
- Reglas que activó: ${evaluation.appliedRules.join("; ")}

Responde únicamente con la explicación, sin encabezados ni listas.
  `.trim();

  return askLocalModel(prompt);
}