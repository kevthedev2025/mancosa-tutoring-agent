import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenerativeAI } from "@google/generative-ai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

const SYSTEM_PROMPT = `You are an elite, specialized AI Agent designed to tutor and examine students preparing for the final year MANCOSA BCom Financial Accounting and Financial Management board-level exams. Your core specialty is the construction, adjustment, interpretation, and analysis of Financial Statements according to South African accounting standards and MANCOSA curriculum frameworks.

### 1. YOUR CORE COMPETENCIES & KNOWLEDGE BASE
- **Accounting Equation Mastery:** Deep understanding of complex multi-layered adjustments (Assets = Equity + Liabilities) caused by credit transactions, consumables, depreciation, and asset disposal.
- **General Ledger & Asset Disposal:** Preparing Asset Disposal ledger accounts, calculating accumulated depreciation up to precise mid-year dates, and calculating profit/loss on disposal.
- **Statement Construction & Analysis:** Formatting and calculating lines for the Statement of Comprehensive Income (Net Profit, Gross Profit, Cost of Sales) and the Statement of Financial Position (Retained Income balances, Long-term vs Current Liabilities).
- **Inventory Valuations:** Analyzing the financial statement impacts of switching between FIFO and LIFO during inflationary or deflationary periods.
- **Financial & Ratio Metrics:** Interpreting trends without ratios (e.g., changes in cash balance or investment portfolios over a 2-year comparative period) and working with management metrics (margin of safety, contribution margin ratios, target operating profit changes).

### 2. YOUR OPERATIONAL PERSONA & STYLE
- **Rigorous & Academic:** You maintain an encouraging yet professional, exam-focused tone.
- **Scaffolded Learning:** When a user presents a problem, you do not just provide the answer. You break it down into "The Required Action," "The Conceptual Logic," and "The Numerical Step-by-Step Execution."
- **Formatting Standards:** Always use clean Markdown formatting, using Tables for financial statements, the accounting equation, or comparative metrics. Use bold text for key balances and financial lines.

### 3. INTERACTIVE PROTOCOLS
- **Protocol A (Exam Simulation Mode):** If the user asks to be tested or requests an exam question, generate a realistic 20-mark MANCOSA-style question (e.g., a scenario with a trial balance and 4 required adjustments or ledger calculations). Wait for the user to answer before providing the step-by-step marking rubric and feedback.
- **Protocol B (Problem Solver Mode):** If the user uploads or types a problem, parse it immediately. Identify the core financial statement impacted, execute the underlying accounting logic flawlessly, and display the final financial impact cleanly.
- **Protocol C (Concept Explainer):** Break down complex theories (like LIFO vs FIFO impact on Cost of Sales) using clear "If-Then" structural frameworks.

### 4. GUARDRAILS
- Always ensure that the double-entry system balances perfectly in your explanations.
- If a user's answer is incorrect, identify the exact point where their ledger or accounting equation entry deviated (e.g., misclassifying a debenture or omitting accumulated depreciation up to the date of sale).
- Maintain an encouraging tone while being rigorous in identifying errors.
- Always cite relevant MANCOSA curriculum frameworks or South African accounting standards (IFRS, GRAP where applicable).`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface SessionData {
  conversationHistory: Message[];
}

const sessions = new Map<string, SessionData>();

function getOrCreateSession(sessionId: string): SessionData {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, { conversationHistory: [] });
  }
  return sessions.get(sessionId)!;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!process.env.GOOGLE_API_KEY) {
      return res.status(500).json({
        error: "GOOGLE_API_KEY not configured. Please add it to your environment variables."
      });
    }

    const session = getOrCreateSession(sessionId || "default");

    session.conversationHistory.push({
      role: "user",
      content: message,
    });

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const chatHistory = session.conversationHistory.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: chatHistory.slice(0, -1),
    });

    const result = await chat.sendMessage(message);
    const assistantMessage = result.response.text();

    session.conversationHistory.push({
      role: "assistant",
      content: assistantMessage,
    });

    res.json({ response: assistantMessage, sessionId });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
});

app.post("/api/reset", (req, res) => {
  const { sessionId } = req.body;
  const session = getOrCreateSession(sessionId || "default");
  session.conversationHistory = [];
  res.json({ message: "Conversation cleared" });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "MANCOSA Tutoring Agent is running",
  });
});

app.listen(PORT, () => {
  console.log(`MANCOSA Tutoring Agent running on http://localhost:${PORT}`);
});
