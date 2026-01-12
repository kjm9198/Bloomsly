import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

export async function POST(req: Request) {
  if (!API_KEY) {
    return NextResponse.json({ error: "Gemini API Key missing" }, { status: 500 });
  }

  try {
    const { missionId, context } = await req.json();

    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
    You are 'Sprout-E', a helpful robot tutor for a 15-year-old learning Python.
    The user is currently on Mission: ${missionId}.
    Context: ${context || "Learning basic Python concepts."}
    
    Task: Explain the current concept to a 15-year-old using a short, witty metaphor. 
    Constraints: 
    - Max 30 words.
    - Be encouraging and slightly robotic/cute.
    - No technical jargon without a metaphor.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ tip: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: "Failed to get tip" }, { status: 500 });
  }
}
