import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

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

class MANCOSATutoringAgent {
  private conversationHistory: Message[] = [];
  private chatSession: any;

  constructor() {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    this.chatSession = model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 2048,
      },
    });
  }

  async chat(userMessage: string): Promise<string> {
    this.conversationHistory.push({
      role: "user",
      content: userMessage,
    });

    try {
      const result = await this.chatSession.sendMessage([
        { text: SYSTEM_PROMPT },
        { text: userMessage },
      ]);

      const assistantMessage = result.response.text();

      this.conversationHistory.push({
        role: "assistant",
        content: assistantMessage,
      });

      return assistantMessage;
    } catch (error) {
      throw new Error(`Gemini API error: ${error}`);
    }
  }

  resetConversation(): void {
    this.conversationHistory = [];
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    this.chatSession = model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 2048,
      },
    });
  }

  getConversationHistory(): Message[] {
    return this.conversationHistory;
  }
}

// Main interactive loop
async function main() {
  const agent = new MANCOSATutoringAgent();
  const readline = await import("readline");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("═══════════════════════════════════════════════════════════");
  console.log("   MANCOSA BCom Financial Accounting Tutoring Agent");
  console.log("   Exam Preparation & Problem Solving");
  console.log("═══════════════════════════════════════════════════════════");
  console.log(
    "\nWelcome! I'm your dedicated tutoring agent for MANCOSA BCom Financial Accounting."
  );
  console.log(
    "You can ask me to: test you (Protocol A), solve problems (Protocol B),"
  );
  console.log(
    "or explain concepts (Protocol C). Type 'reset' to clear conversation, 'exit' to quit.\n"
  );

  const askQuestion = () => {
    rl.question("You: ", async (input) => {
      const userInput = input.trim();

      if (userInput.toLowerCase() === "exit") {
        console.log(
          "\nThank you for studying with me. Best of luck with your MANCOSA exams!"
        );
        rl.close();
        process.exit(0);
      }

      if (userInput.toLowerCase() === "reset") {
        agent.resetConversation();
        console.log("Conversation history cleared.\n");
        askQuestion();
        return;
      }

      if (!userInput) {
        askQuestion();
        return;
      }

      try {
        const response = await agent.chat(userInput);
        console.log("\nAgent:", response, "\n");
      } catch (error) {
        console.error("Error:", error);
      }

      askQuestion();
    });
  };

  askQuestion();
}

main().catch(console.error);
