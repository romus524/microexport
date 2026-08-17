import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // --- API Routes ---
  app.post("/api/ai/command", async (req, res) => {
    try {
      const { command, context } = req.body;
      const prompt = `You are the AI Command Center for "MicroExport AI", a business operating system.
      The user runs a fashion retail business called "Kigali Urban Wear".
      User command: "${command}"
      Context data: ${JSON.stringify(context).substring(0, 1500)}...
      
      Respond directly to the user as their helpful AI assistant. Be concise, intelligent, and action-oriented.
      Format your response in plain text or simple markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (error) {
      console.error("AI Command Error:", error);
      res.status(500).json({ error: "Failed to process AI command." });
    }
  });

  app.post("/api/ai/generate-campaign", async (req, res) => {
    try {
      const { name, product, audience, goal, budget } = req.body;
      const prompt = `Create a marketing campaign strategy for a fashion retail brand.
      Campaign Name: ${name}
      Product: ${product}
      Target Audience: ${audience}
      Goal: ${goal}
      Budget: ${budget}
      
      Respond with a JSON object exactly like this:
      {
        "strategy": "Overall strategy description...",
        "headline": "A catchy headline",
        "description": "A compelling description",
        "channels": ["Instagram", "TikTok"],
        "contentIdeas": ["Idea 1", "Idea 2"]
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error("AI Campaign Error:", error);
      res.status(500).json({ error: "Failed to generate campaign." });
    }
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();