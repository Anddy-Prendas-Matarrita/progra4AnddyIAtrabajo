import express from "express";
import { analyzeSurvivor } from "./src/ai/aiService";
import { analyzeSurvivorEnhanced } from "./src/ai/aiServiceEnhanced";

const app = express();
app.use(express.json());

app.post("/api/v1/ai/survivor-analysis", (req, res) => {
  const result = analyzeSurvivor(req.body);
  res.json(result);
});

app.post("/api/v1/ai/survivor-analysis/enhanced", async (req, res) => {
  try {
    const result = await analyzeSurvivorEnhanced(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: "Error al procesar el análisis mejorado del campamento"
    });
  }
});

app.listen(3000, () => {
  console.log("API ejecutándose en http://localhost:3000");
});