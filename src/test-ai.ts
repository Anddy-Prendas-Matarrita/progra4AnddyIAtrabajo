import { analyzeSurvivor } from "./ai/aiService";

const survivor = {
  name: "Carlos Méndez",
  age: 32,
  previousProfession: "Enfermero",
  hasBite: false,
  hasFever: false,
  isInjured: false,
  physicalCondition: "MEDIA" as const,
  skills: ["primeros auxilios", "organización", "atención médica"]
};

const result = analyzeSurvivor(survivor);
console.log(result);