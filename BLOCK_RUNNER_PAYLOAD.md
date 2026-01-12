# AI Observer Payload Structure & Protocol

## 1. API Payload Structure
To enable Sprout-E to "see" the playground, we will send the following JSON payload to `/api/ai/sprout-tip`:

```json
{
  "missionId": "01_data_box",
  "language": "pl", // 'en' | 'pl' | 'vi'
  "isEvaluation": true, // User clicked "RUN"
  "context": {
    "track": "python",
    "blocks": [
      { "type": "variable", "value": "Result" },
      { "type": "operator", "value": "=" },
      { "type": "value", "value": "100" }
    ],
    "expectedLogic": "variable -> operator -> value"
  }
}
```

## 2. Gemini 3 PRO Prompt Strategy
We will inject this context into a structured system prompt:

```text
You are Sprout-E, a futuristic AI tutor for a 15-year-old coding agent.
Language: POLISH (PL)
Mission: 01_data_box (Variables)
User's Code Sequence: [Variable: Result] -> [Operator: =] -> [Value: 100]

TASK:
1. Analyze if the logic is valid Python syntax.
2. If VALID: Congratulate them with a "Career Link" (e.g., "Great job! Data Engineers use variables like boxes to store user IDs.").
3. If INVALID: Give a witty, robotic hint (e.g., "Beep boop! You created a box but forgot to put anything inside!").
4. Tone: Encouraging, futuristic, concise (max 2 sentences).
```

## 3. Engineer's Question: Interruption Protocol
**Q: Should Sprout-E "interrupt" the user if it detects a major mistake?**

**A: NO.**
*Reasoning:* "Clippy" style interruptions are annoying and break the flow state. We should only trigger the AI analysis when:
1. The user clicks **RUN** (Feedback Loop).
2. The user stays idle for >60 seconds (Gentle Nudge).
3. The user explicitly clicks the "Scanner" button.
*Recommendation:* Keep it passive until interaction.
