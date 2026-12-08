import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { asset } = await req.json();

    // The prompt explicitly avoids asking for secrets based on our USP.
    const prompt = `
You are a legacy planning AI for the "Digital Legacy Manager" app.
Your job is to generate a step-by-step instruction plan for a digital asset so the user's nominees can manage it if the user becomes unavailable.

Asset Details:
Name: ${asset.name}
Category: ${asset.category}
Description: ${asset.description || "None"}
Nominee Assigned: ${asset.nomineeId ? "Yes" : "No"}

CRITICAL RULES:
1. NEVER instruct the user to store passwords, seed phrases, private keys, or 2FA codes.
2. Provide exactly 3 to 5 actionable steps.
3. Be concise and practical.
4. Return ONLY a JSON object in this exact format:
{
  "steps": ["step 1", "step 2", "step 3"],
  "notes": "A brief summary note."
}
`;

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "No API key" }, { status: 500 });
    }
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY && apiKey) {
      process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;
    }

    const { text } = await generateText({
      model: google("gemini-1.5-flash"),
      prompt,
      temperature: 0.2,
    });

    const parsed = JSON.parse(text.replace(/```json/g, "").replace(/```/g, ""));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("AI Plan Gen Error:", error);
    return NextResponse.json({ error: "Failed to generate" }, { status: 500 });
  }
}
