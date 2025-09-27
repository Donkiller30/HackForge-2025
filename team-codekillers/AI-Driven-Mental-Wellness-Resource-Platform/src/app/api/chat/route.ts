import { NextRequest } from "next/server";

// Use dynamic import so the SDK is included only on server
let genAI: any;
async function getGemini() {
  if (!genAI) {
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages must be an array" }), { status: 400 });
    }

    const systemPreamble = `You are WellnessAI, a supportive, evidence-informed wellbeing companion.
    Be kind, practical, and non-judgmental. For any acute risk (self-harm, harm to others), advise seeking immediate help and provide generic crisis guidance, without pretending to be a clinician.`;

    const gen = await getGemini();
    const envModel = process.env.GEMINI_MODEL?.trim();
    const candidates = envModel
      ? [envModel]
      : [
          "gemini-1.5-flash-latest",
          "gemini-1.5-flash",
          "gemini-1.0-pro-latest",
          "gemini-1.0-pro",
          "gemini-pro",
          "models/gemini-1.5-flash",
          "models/gemini-pro",
        ];

    const contents = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    let text = "";
    let lastErr: any = null;
    for (const modelName of candidates) {
      try {
        console.log(`Trying model: ${modelName}`);
        const model = gen.getGenerativeModel({ model: modelName, systemInstruction: systemPreamble });
        const result = await model.generateContent({ contents });
        text = result.response.text();
        console.log(`Success with model: ${modelName}`);
        if (text) break; // success
      } catch (e) {
        lastErr = e;
        // try next model
      }
    }
    if (!text) {
      const msg = lastErr?.message || "Model failed without details";
      console.error("Gemini all candidates failed", msg);
      return new Response(
        JSON.stringify({ error: "Gemini request failed", details: msg }),
        { status: 502, headers: { "content-type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ content: text }), {
      headers: { "content-type": "application/json" },
    });
  } catch (err: any) {
    const msg = err?.message || "Server error";
    console.error("/api/chat error", msg, err?.response || err);
    // Try to surface API error payload if present
    let details: any = undefined;
    try {
      if (err?.response) {
        const j = await err.response.json?.();
        details = j;
      }
    } catch {}
    return new Response(JSON.stringify({ error: msg, details }), { status: 500, headers: { "content-type": "application/json" } });
  }
}

export const dynamic = "force-dynamic"; // avoid caching for dev
