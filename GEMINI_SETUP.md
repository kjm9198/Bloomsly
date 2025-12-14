# Google Gemini AI Setup

## Get Your Free API Key

Google Gemini offers a generous **free tier** that's perfect for LearnPath:

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

## Free Tier Limits

- **60 requests per minute**
- **1,500 requests per day**
- **1 million tokens per day**
- No credit card required!

## Setup Instructions

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Add your Gemini API key to `.env.local`:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. Restart your development server:
   ```bash
   npm run dev
   ```

## Features

### AI Chat Assistant
Students can ask questions and get helpful responses:
- Located in lesson pages
- Context-aware responses
- Encourages learning without giving direct answers

### AI Hints
Get intelligent hints for exercises:
- Analyzes the question and student's attempt
- Provides guidance without spoiling the answer
- Supportive and educational

## API Routes

- `POST /api/ai/chat` - Chat with AI tutor
- `POST /api/ai/hint` - Get hints for exercises

## Usage Example

```typescript
// Get AI hint
const response = await fetch('/api/ai/hint', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    question: 'What is the past tense of "go"?',
    userAnswer: 'goed',
  }),
});

const { hint } = await response.json();
```

## Deployment to Vercel

Add your `GEMINI_API_KEY` to Vercel environment variables:

1. Go to your project settings on Vercel
2. Navigate to Environment Variables
3. Add `GEMINI_API_KEY` with your API key value
4. Redeploy your application

## Safety & Privacy

- All requests are authenticated (requires Clerk login)
- API key is stored server-side only
- No student data is sent to Google
- Questions and answers are not stored by Google Gemini
