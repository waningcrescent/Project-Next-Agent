import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { UNILEVER_BRANDS, UNILEVER_CATEGORIES } from "./src/data/unileverBrands";
import { PRESET_SIGNALS } from "./src/data/presetSignals";
import { 
  runSignalEvaluation, 
  finalizeStage5Localization, 
  generateRawMarkdownReport,
  evaluateStage6,
  evaluateStage7,
  rerunEvaluationWithSelectedBrand,
  rerunEvaluationWithSelectedConcept
} from "./src/services/signalEngine";
import { SignalInput, SignalReport } from "./src/types";

dotenv.config();

const PORT = 3000;

// Lazy initialization for Google Gen AI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

/**
 * Robust Gemini content generator with automatic fallback models and transient error retries (503 / 429).
 */
async function generateCreativeEnhancement(prompt: string): Promise<string | null> {
  const ai = getAIClient();
  if (!ai) return null;

  // Ordered list of supported models for failover
  const candidateModels = ["gemini-3.7-flash", "gemini-3.1-flash-lite"];

  for (const model of candidateModels) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const timeoutPromise = new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error("Gemini request timeout")), 5000)
        );

        const apiPromise = ai.models.generateContent({
          model,
          contents: prompt,
        });

        const aiResp = await Promise.race([apiPromise, timeoutPromise]);
        if (aiResp && aiResp.text) {
          return aiResp.text.trim();
        }
      } catch (err: any) {
        const isTransient = 
          err?.status === "UNAVAILABLE" || 
          err?.error?.code === 503 || 
          err?.error?.code === 429 || 
          err?.message?.includes("503") ||
          err?.message?.includes("high demand") ||
          err?.message?.includes("timeout");

        if (isTransient && attempt < 2) {
          // Short delay before retry
          await new Promise(r => setTimeout(r, 400 * attempt));
          continue;
        }
        // If transient or failed on this model, proceed to fallback model
        break;
      }
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API 1: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ 
      status: "ok", 
      system: "Unilever Project NEXT Signal-to-Shelf Agent",
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // API 2: Reference Brands and Categories
  app.get("/api/brands", (_req, res) => {
    res.json({
      categories: UNILEVER_CATEGORIES,
      brands: UNILEVER_BRANDS,
      totalBrands: UNILEVER_BRANDS.length
    });
  });

  // API 3: Presets
  app.get("/api/presets", (_req, res) => {
    res.json({ presets: PRESET_SIGNALS });
  });

  // API 4: Evaluate Signal through all 7 Stages
  app.post("/api/evaluate", async (req, res) => {
    try {
      const input: SignalInput = req.body;
      if (!input.trendTitle || !input.timeSeries || input.timeSeries.length === 0) {
        return res.status(400).json({ error: "Missing required fields: trendTitle and timeSeries" });
      }

      // Execute master 7-stage engine
      const report = runSignalEvaluation(input);

      // Optional AI Enhancement if Gemini Key is active & signal proceeds to stage 4
      if (report.stage4 && report.stage2) {
        try {
          const prompt = `You are Unilever's Project NEXT creative brand director. 
Trend: "${input.trendTitle}" (${input.trendDescription || 'Emerging social consumer trend'})
Brand: ${report.stage4.brandName} (${report.stage2.pass2.winnerBrand.category}).
Tagline: "${report.stage4.tagline}".
Review this trend and provide 1 expert strategic advice note on how ${report.stage4.brandName} should position itself for maximal authenticity without appearing opportunistic. Keep it to 2 crisp sentences.`;

          const aiText = await generateCreativeEnhancement(prompt);
          if (aiText) {
            report.stage4.strongestReasoning += `\n\nExecutive Director Note: ${aiText}`;
          }
        } catch {
          // Graceful silent fallback to deterministic engine output
        }
      }

      res.json(report);
    } catch (error: any) {
      console.error("Evaluation error:", error);
      res.status(500).json({ error: error.message || "Failed to evaluate signal" });
    }
  });

  // API 4.5: Human Brand Director Confirm / Override Brand Route
  app.post("/api/confirm-brand-route", (req, res) => {
    try {
      const { report, brandId } = req.body as { report: SignalReport; brandId: string };
      if (!report || !report.stage2 || !brandId) {
        return res.status(400).json({ error: "Missing required report or brandId" });
      }

      const updatedReport = rerunEvaluationWithSelectedBrand(report, brandId);
      res.json(updatedReport);
    } catch (error: any) {
      console.error("Brand route confirmation error:", error);
      res.status(500).json({ error: error.message || "Failed to confirm brand route" });
    }
  });

  // API 4.8: Human Creative Director Confirm / Override Top Concept
  app.post("/api/select-concept", (req, res) => {
    try {
      const { report, conceptId, notes } = req.body as { report: SignalReport; conceptId: number; notes?: string };
      if (!report || !report.stage4 || typeof conceptId !== 'number') {
        return res.status(400).json({ error: "Missing required report or conceptId" });
      }

      const updatedReport = rerunEvaluationWithSelectedConcept(report, conceptId, notes);
      res.json(updatedReport);
    } catch (error: any) {
      console.error("Concept selection error:", error);
      res.status(500).json({ error: error.message || "Failed to select concept" });
    }
  });

  // API 5: Human-In-The-Loop Stage 5 Localization Finalization
  app.post("/api/localize", (req, res) => {
    try {
      const { report, answers } = req.body as { report: SignalReport; answers: Record<string, string> };
      if (!report || !report.stage5 || !report.stage4) {
        return res.status(400).json({ error: "Invalid report state for localization" });
      }

      const updatedStage5 = finalizeStage5Localization(report.stage5, answers || {}, report.stage4);
      const updatedStage6 = evaluateStage6(report.input, report.stage2!, report.stage4, updatedStage5);
      const updatedStage7 = evaluateStage7(updatedStage5);

      const updatedReport: SignalReport = {
        ...report,
        stage5: updatedStage5,
        stage6: updatedStage6,
        stage7: updatedStage7,
        executionStatus: 'COMPLETED',
        rawMarkdownReport: generateRawMarkdownReport(
          report.input,
          report.stage1,
          report.stage2,
          report.stage3,
          report.stage4,
          updatedStage5,
          updatedStage6,
          updatedStage7
        )
      };

      res.json(updatedReport);
    } catch (error: any) {
      console.error("Localization error:", error);
      res.status(500).json({ error: error.message || "Failed to finalize localization" });
    }
  });

  // API 6: Sign-off in Stage 7
  app.post("/api/sign-off", (req, res) => {
    try {
      const { report, signerName, signerRole, notes, approvedMarkets } = req.body;
      if (!report || !report.stage7) {
        return res.status(400).json({ error: "Invalid report state for approval" });
      }

      const stage7 = {
        ...report.stage7,
        isApproved: true,
        approvalRecord: {
          signerName: signerName || "Brand Lead",
          signerRole: signerRole || "VP Brand Strategy",
          notes: notes || "Approved for immediate publication.",
          timestamp: new Date().toISOString(),
          approvedMarkets: approvedMarkets || report.stage7.candidateMarkets
        }
      };

      const updatedReport: SignalReport = {
        ...report,
        stage7,
        rawMarkdownReport: generateRawMarkdownReport(
          report.input,
          report.stage1,
          report.stage2,
          report.stage3,
          report.stage4,
          report.stage5,
          report.stage6,
          stage7
        )
      };

      res.json(updatedReport);
    } catch (error: any) {
      console.error("Sign-off error:", error);
      res.status(500).json({ error: error.message || "Failed to record sign-off" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Unilever Signal-to-Shelf Agent running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
