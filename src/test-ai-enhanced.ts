import { analyzeSurvivorEnhanced } from "./ai/aiServiceEnhanced";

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

analyzeSurvivorEnhanced(survivor).then(result => {
  console.log(JSON.stringify(result, null, 2));
});