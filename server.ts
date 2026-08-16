import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// In-memory data store for quotes & procurement requests (persists during server lifetime)
const quoteRequests: any[] = [
  {
    id: "ELY-QUOTE-2026-001",
    fullName: "Mamadou Diallo",
    company: "Conakry Commerce Group",
    phone: "+224 621 55 44 33",
    email: "m.diallo@ccg-guinea.gn",
    whatsApp: "+224 621 55 44 33",
    projectType: "Commercial",
    servicesRequired: ["Architectural Design", "Structural Engineering", "Procurement"],
    location: "Kaloum, Conakry",
    budgetRange: "$250,000 - $500,000",
    timeline: "6 - 12 Months",
    preferredStartDate: "2026-09-15",
    description: "Construction of a 5-story commercial office building with aluminum glass facade and structural steel frames.",
    status: "Under Review",
    createdAt: new Date().toISOString(),
  }
];

const procurementRequests: any[] = [
  {
    id: "ELY-PROC-2026-102",
    fullName: "Kadiatou Camara",
    company: "Société Immobilière de Kindia",
    phone: "+224 664 12 34 56",
    email: "k.camara@sik.gn",
    items: [
      { name: "Deformed Steel Rebar (12mm)", qty: "25 Tons", estimatedCost: "$22,500" },
      { name: "High-Grade Portland Cement (50kg)", qty: "1,200 Bags", estimatedCost: "$10,800" },
      { name: "Double-Glazed Aluminum Frame Panels", qty: "85 Sqm", estimatedCost: "$14,450" }
    ],
    totalEstimatedBudget: "$47,750",
    location: "Kindia, Guinea",
    status: "Pending",
    createdAt: new Date().toISOString(),
  }
];

// Initialize Gemini client server-side
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Submit Quote Request
app.post("/api/quotes", (req, res) => {
  const data = req.body;
  const quoteId = `ELY-QUOTE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newQuote = {
    id: quoteId,
    ...data,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  quoteRequests.unshift(newQuote);
  res.json({ success: true, quoteId, quote: newQuote });
});

// Get Quote Requests (for Admin)
app.get("/api/quotes", (_req, res) => {
  res.json({ success: true, quotes: quoteRequests });
});

// Submit Procurement Inquiry
app.post("/api/procurement-inquiries", (req, res) => {
  const data = req.body;
  const procId = `ELY-PROC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newInquiry = {
    id: procId,
    ...data,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  procurementRequests.unshift(newInquiry);
  res.json({ success: true, procId, inquiry: newInquiry });
});

// Get Procurement Inquiries (for Admin)
app.get("/api/procurement-inquiries", (_req, res) => {
  res.json({ success: true, inquiries: procurementRequests });
});

// AI Consultant API
app.post("/api/ai-consultant", async (req, res) => {
  try {
    const { prompt, language = "en", context } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!ai) {
      // Fallback structured response if key is missing in dev
      return res.json({
        response: language === "fr"
          ? "Bienvenue chez ELYGON. Nos équipes d'ingénieurs et d'architectes sont prêtes à analyser votre projet. Veuillez préciser vos besoins en conception, études géotechniques, approvisionnement en matériaux ou travaux d'exécution technique à Conakry et en Guinée."
          : "Welcome to ELYGON. Our team of architectural and structural engineering experts is ready to assist your project. Please specify your requirements for design, site survey, material procurement, or technical execution across Guinea.",
      });
    }

    const systemInstruction = `You are ELYGON's Senior Architectural & Structural Engineering Consultant.
ELYGON is an integrated architectural, engineering, construction, procurement, and technical services consultancy based in Guinea (Conakry, Kankan, Kindia, Labé) operating with international standards.
ELYGON's core services:
1. Architectural & Engineering Design (Building design, structural calculation, technical drawings)
2. Urban Planning & Land Sourcing
3. Land & GIS Surveying (Topography, site measurements, GIS mapping)
4. Landscaping & Renovation (Upgrades, exterior, restoration)
5. Interior Design & Decoration (Ceilings, flooring, custom lighting)
6. Procurement & Material Sourcing (Local steel/cement/aggregates and imported specialized materials)
7. Technical Execution (Industrial Welding, Metal Fabrication, Aluminum Doors/Windows/Partitions, Custom Upholstery, Custom Interior Fittings)

Philosophy: "Everything Under One Roof" - From Planning to Completion.

Language requirement: Respond in ${language === "fr" ? "French" : "English"}.
Maintain a professional, highly credible, precise corporate tone. Offer helpful advice on building standards, materials selection for tropical coastal climates (like Guinea), structural considerations, survey steps, and invite the client to submit a formal quote request.
Keep answers concise (2-4 short structured paragraphs or bullet points).`;

    const modelResponse = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = modelResponse.text || "Thank you for reaching out to ELYGON. Our technical team is reviewing your query.";
    res.json({ response: replyText });
  } catch (err: any) {
    console.error("AI Consultant Error:", err);
    res.status(500).json({ error: "Failed to generate AI consultation response." });
  }
});

// Vite Middleware & Static Server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ELYGON Corporate Application running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
