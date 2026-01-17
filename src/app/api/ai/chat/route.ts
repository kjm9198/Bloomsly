import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { ConvexHttpClient } from 'convex/browser';
import { api } from '@/../convex/_generated/api';
import { SPROUTSLY_ARCHITECT_PROMPT } from '@/lib/ai/prompts';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL;

export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated
    const { userId, getToken } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (!CONVEX_URL) {
      return NextResponse.json(
        { error: 'Convex URL missing' },
        { status: 500 }
      );
    }

    const token = await getToken({ template: 'convex' });
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const convex = new ConvexHttpClient(CONVEX_URL);
    convex.setAuth(token);

    const usage = await convex.mutation(api.functions.checkAndIncrementAiUsage, {
      route: 'chat',
    });

    if (!usage.allowed) {
      return NextResponse.json(
        {
          error: 'Daily limit reached',
          limit: usage.limit,
          remaining: usage.remaining,
        },
        { status: 429 }
      );
    }

    const { message, context } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get the Gemini Pro model (free tier)
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Build the prompt with context
    const systemPrompt = process.env.AI_SYSTEM_PROMPT || SPROUTSLY_ARCHITECT_PROMPT;
    const prompt = `${systemPrompt}

  ${context ? `Context: ${context}\n\n` : ''}Student question: ${message}`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({
      message: text,
      success: true,
    });
  } catch (error: any) {
    console.error('AI Chat Error:', error);
    
    // Handle specific Gemini errors
    if (error.message?.includes('API key')) {
      return NextResponse.json(
        { error: 'AI service not configured. Please add GEMINI_API_KEY to environment variables.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to get AI response. Please try again.' },
      { status: 500 }
    );
  }
}
