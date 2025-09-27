import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "GEMINI_API_KEY is not set" }), { status: 400 });
    }

    // Make direct API call to list models
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    
    if (!response.ok) {
      return new Response(JSON.stringify({ error: "Failed to fetch models", details: data }), { 
        status: response.status 
      });
    }
    
    return new Response(JSON.stringify({ 
      models: data.models?.map((model: any) => ({
        name: model.name,
        displayName: model.displayName,
        description: model.description,
        supportedGenerationMethods: model.supportedGenerationMethods
      })) || []
    }), {
      headers: { "content-type": "application/json" },
    });
  } catch (err: any) {
    const msg = err?.message || "Server error";
    console.error("/api/models error", msg, err);
    return new Response(JSON.stringify({ error: msg }), { 
      status: 500, 
      headers: { "content-type": "application/json" } 
    });
  }
}

export const dynamic = "force-dynamic";