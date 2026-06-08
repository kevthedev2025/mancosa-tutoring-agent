# MANCOSA BCom Financial Accounting Tutoring Agent

An elite, specialized AI Agent designed to tutor and examine students preparing for the final year MANCOSA BCom Financial Accounting and Financial Management board-level exams.

## Features

### Core Competencies
- **Accounting Equation Mastery** — Deep understanding of complex multi-layered adjustments (Assets = Equity + Liabilities)
- **General Ledger & Asset Disposal** — Asset Disposal accounts, accumulated depreciation calculations, profit/loss on disposal
- **Statement Construction & Analysis** — Statement of Comprehensive Income and Statement of Financial Position formatting
- **Inventory Valuations** — FIFO vs LIFO impact analysis during inflationary/deflationary periods
- **Financial & Ratio Metrics** — Trend analysis and management metrics interpretation

### Three Interactive Protocols

#### Protocol A: Exam Simulation Mode
Request exam questions (20-mark MANCOSA-style scenarios) with:
- Trial balance adjustments
- Ledger calculations
- Complex accounting scenarios

The agent generates questions and waits for your answers before providing detailed marking rubrics and feedback.

#### Protocol B: Problem Solver Mode
Upload or type accounting problems and receive:
- Immediate problem parsing
- Identification of impacted financial statements
- Step-by-step numerical solutions
- Clean final financial statement formatting

#### Protocol C: Concept Explainer
Request explanations of complex theories with:
- Clear "If-Then" structural frameworks
- Real-world examples
- Comparative analysis (e.g., LIFO vs FIFO)

## Installation

### Prerequisites
- Node.js 18+ and npm
- A Google API key (set as `GOOGLE_API_KEY` environment variable) - [Get one here](https://makersuite.google.com/app/apikey)

### Setup

1. **Clone or navigate to the project directory:**
   ```bash
   cd mancosa-tutoring-agent
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the TypeScript:**
   ```bash
   npm run build
   ```

4. **Set your API key:**
   ```bash
   export GOOGLE_API_KEY="your-google-api-key"
   ```

## Usage

### Interactive CLI Mode
Start the interactive tutoring session:
```bash
npm start
```

You'll see a prompt where you can:
- Ask for exam questions: *"Give me a 20-mark exam question on asset disposal"*
- Submit problems: *"I have a trial balance with these adjustments..."*
- Request explanations: *"Explain LIFO vs FIFO impact on Cost of Sales"*
- Type `reset` to clear conversation history
- Type `exit` to quit

### Example Interactions

#### Requesting an Exam Question
```
You: Give me a 20-mark exam question on asset disposal with ledger accounts.

Agent: [Generates a detailed MANCOSA-style scenario with trial balance, disposal details, and required adjustments]
```

#### Problem Solving
```
You: I have a trial balance showing equipment at R50,000 with accumulated depreciation of R12,000. 
The equipment was sold for R35,000 on 30 June. Calculate the profit/loss on disposal.

Agent: [Breaks down: Required Action → Conceptual Logic → Step-by-Step Execution]
```

#### Concept Explanation
```
You: How does switching from FIFO to LIFO during inflation affect Cost of Sales?

Agent: [Provides structured If-Then framework with numerical examples]
```

## Deployment Options

### Option 1: Local CLI (Recommended for Learning)
```bash
npm start
```

### Option 2: API Endpoint (Production Deployment)
Create a wrapper using Express.js or similar:

```typescript
import express from "express";
import { MANCOSATutoringAgent } from "./agent";

const app = express();
const agent = new MANCOSATutoringAgent();

app.post("/api/ask", async (req, res) => {
  const { question } = req.body;
  const response = await agent.chat(question);
  res.json({ response });
});

app.listen(3000, () => console.log("Agent running on port 3000"));
```

### Option 3: Slack Integration
Create a Slack bot that routes messages to the agent:

```typescript
import { App } from "@slack/bolt";
import { MANCOSATutoringAgent } from "./agent";

const slackApp = new App({ token: process.env.SLACK_BOT_TOKEN });
const agent = new MANCOSATutoringAgent();

slackApp.message(async ({ message, say }) => {
  const response = await agent.chat(message.text);
  await say(response);
});

slackApp.start();
```

## Agent Behavior Guardrails

The agent ensures:
1. ✅ **Double-entry System Balance** — All ledger entries balance perfectly
2. ✅ **Precision in Calculations** — Accumulated depreciation to exact dates, rounding per South African standards
3. ✅ **Error Identification** — Pinpoints exact deviations in student answers (e.g., misclassified debentures)
4. ✅ **Encouraging Tone** — Rigorous feedback delivered supportively
5. ✅ **Curriculum Alignment** — References MANCOSA frameworks and IFRS standards

## Model Configuration

The agent uses **Gemini 2.0 Flash** for fast, high-quality responses on complex financial scenarios. You can modify the model in `src/agent.ts`:

```typescript
model: "gemini-2.0-flash", // Change to gemini-1.5-pro for more advanced reasoning
```

## Environment Variables

```bash
GOOGLE_API_KEY=your-api-key-here
NODE_ENV=production  # or development
```

## Troubleshooting

### "API Key not found"
Ensure `GOOGLE_API_KEY` is set:
```bash
export GOOGLE_API_KEY="your-key-here"
echo $GOOGLE_API_KEY  # Verify it's set
```

### "Module not found"
Rebuild TypeScript:
```bash
npm run build
```

### Slow responses
The agent uses Gemini 2.0 Flash for balance between speed and quality. For more advanced reasoning (slower), switch to Gemini 1.5 Pro in `src/agent.ts`.

## Support & Feedback

For issues or feature requests related to the agent's tutoring capabilities, document the scenario and the agent's response.

## License

Internal use for MANCOSA student preparation.

---

**Ready to ace your MANCOSA exams!** 📚✅
