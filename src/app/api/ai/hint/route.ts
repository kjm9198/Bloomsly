import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { ConvexHttpClient } from 'convex/browser';
import { api } from '@/../convex/_generated/api';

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
      route: 'hint',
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

    const { question, userAnswer, correctAnswer } = await request.json();

    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    // Get the Gemini Pro model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Build hint prompt
    const prompt = `You are a helpful tutor. A student is working on this question:

Question: ${question}
${userAnswer ? `Student's attempt: ${userAnswer}` : ''}
${correctAnswer ? `Correct answer: ${correctAnswer}` : ''}

Provide a helpful hint that guides the student toward the right answer without giving it away completely. 
Be encouraging and focus on the learning process. Keep the hint brief (2-3 sentences).`;

    // Generate hint
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const hint = response.text();

    return NextResponse.json({
      hint,
      success: true,
    });
  } catch (error: any) {
    console.error('AI Hint Error:', error);
    
    return NextResponse.json(
      { error: 'Failed to generate hint. Please try again.' },
      { status: 500 }
    );
  }
}
