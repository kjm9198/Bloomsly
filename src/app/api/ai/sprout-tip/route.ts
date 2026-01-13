import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

export async function POST(req: Request) {
  if (!API_KEY) {
    return NextResponse.json({ error: "Gemini API Key missing" }, { status: 500 });
  }

  try {
    const { missionId, context, isEvaluation, language } = await req.json();

    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    // Determine Logic/Prompt based on evaluation vs tip
    let prompt = "";
    
    if (isEvaluation) {
       // CAREER MODE: Analyze logic and give a career-focused explanation
       prompt = `
       Act as Sprout-E, an expert upbeat AI code mentor.
       Task: Analyze this user's solution for Mission: ${missionId}.
       Language: ${language || 'en'}.
       User Logic Payload: ${context}
       
       Instruction:
       1. If the logic looks valid/sensible (even if simple), output a short "Career Link" explanation (Max 15 words).
       2. Explain how a real professional (Data Scientist or Software Engineer) uses this concept.
       3. Use the requested Language: ${language} for the output.
       4. Tone: High-energy, futuristic, professional.
       `;
    } else {
       // HINT MODE: Standard hint - VERY BRIEF
       prompt = `
       You are 'Sprout-E', a helpful robot tutor for a 15-year-old learning Python/SQL.
       The user is currently on Mission: ${missionId}.
       Context: ${context || "Learning basic concepts."}
       Language: ${language || 'en'}.
       
       Task: Give ONE quick tip or encouragement in ${language}. 
       Constraints: Maximum 12 words. Be encouraging, witty, and slightly robotic.
       Example: "Think step by step! Break the problem into smaller chunks."
       `;
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ tip: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: "Failed to get tip" }, { status: 500 });
  }
}
