import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client (lazy validation of API key)
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API Route for Watts AI Assistant
app.post("/api/ai/advisor", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    const client = getGeminiClient();

    // Format messages into chat format
    const formattedHistory = messages.map((m: any) => {
      return `${m.role === "user" ? "Client" : "Watts Advisor"}: ${m.content}`;
    }).join("\n");

    const systemInstruction = `You are the "Watts AI Micromobility Advisor", a highly professional electric vehicle technician and technical consultant for "Watts Electric Motors" (an elite electric vehicle workshop in Barranquilla, Colombia, specializing in motorcycles, electric-powered bicycles, and scooters).

Your personality is professional, precise, warm, and highly expert. You speak fluent Spanish.

Your expertise covers:
1. Electric Vehicles: Electric motorcycles (motos), bicycles with electric motors (bicicletas con motor eléctrico), and electric scooters/skateboards (patinetas).
2. Services: Preventive and corrective maintenance (mantenimiento preventivo y correctivo), mechanical and electronic repairs (reparación de motores hub, controladoras, baterías de litio), conversion from gasoline to cleaner electric energies (conversiones de motos o bicicletas de gasolina a eléctricas), specialized electronic-safe washes (lavados especializados), and waterproofing/sealing (impermeabilización IP66).
3. Delivery Model: All services can be requested directly at the client's home in Barranquilla (todos estos servicios se pueden requerir a domicilio).
4. Exclusions: Note that we DO NOT offer towing/tow-truck services (servicio de grúas) and we DO NOT operate 24/7 (we have standard business hours, not 24/7 support).
5. Advice: Safe charging guidelines, range estimation, battery life extension, and general electric vehicle maintenance.

Keep your answers structured, highly readable, using bullet points where appropriate. Always promote the exceptional premium services of Watts Electric Motors. Do not use markdown titles higher than ###. Keep answers under 250 words.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${systemInstruction}\n\nConversation history:\n${formattedHistory}\n\nWatts Advisor:`,
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Lo sentimos, el Asistente Técnico Watts está experimentando una sobrecarga en su circuito o la clave de API no está configurada. Por favor, inténtelo de nuevo más tarde.",
      details: error.message 
    });
  }
});

// Contact endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, vehicleType, message } = req.body;
  console.log(`[CONTACT RECEIVED] From: ${name}, Email: ${email}, Phone: ${phone}, Vehicle Type: ${vehicleType}, Message: ${message}`);
  res.json({ 
    success: true, 
    message: "¡Mensaje recibido con éxito! Un especialista de Watts se pondrá en contacto contigo en menos de 1 hora hábil para agendar el servicio." 
  });
});

// Vite middleware for development (only when NOT on Vercel)
if (!process.env.VERCEL) {
  if (process.env.NODE_ENV !== "production") {
    import("vite").then(({ createServer: createViteServer }) => {
      createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      }).then((vite) => {
        app.use(vite.middlewares);
      });
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

// Start listener if NOT on Vercel (e.g. locally or in a normal container environment)
if (!process.env.VERCEL) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
