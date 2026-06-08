/**
 * Example usage patterns for the MANCOSA Tutoring Agent
 * Demonstrates all three protocols in action
 */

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
- If a user's answer is incorrect, identify the exact point where their ledger or accounting equation entry deviated (e.g., misclassifying a debenture or omitting accumulated depreciation up to the date of sale).`;

// Example 1: Protocol A - Exam Simulation Mode
async function exampleExamSimulation() {
  console.log("═══════════════════════════════════════════════");
  console.log("EXAMPLE 1: Protocol A - Exam Simulation Mode");
  console.log("═══════════════════════════════════════════════\n");

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContent([
    { text: SYSTEM_PROMPT },
    {
      text: "Generate a 20-mark MANCOSA-style exam question on asset disposal with at least 4 adjustments required.",
    },
  ]);

  console.log("Generated Exam Question:\n", result.response.text());
}

// Example 2: Protocol B - Problem Solver Mode
async function exampleProblemSolver() {
  console.log("\n═══════════════════════════════════════════════");
  console.log("EXAMPLE 2: Protocol B - Problem Solver Mode");
  console.log("═══════════════════════════════════════════════\n");

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContent([
    { text: SYSTEM_PROMPT },
    {
      text: `I need help solving this problem:

A company's trial balance as at 31 December 2024 shows:
- Equipment: R100,000
- Accumulated Depreciation: R40,000

The equipment was sold on 30 June 2024 for R58,000.
Depreciation rate: 10% per annum (straight-line method).

Calculate:
1. Accumulated depreciation up to the date of sale
2. Book value at the date of sale
3. Profit or loss on disposal`,
    },
  ]);

  console.log("Solution:\n", result.response.text());
}

// Example 3: Protocol C - Concept Explainer
async function exampleConceptExplainer() {
  console.log("\n═══════════════════════════════════════════════");
  console.log("EXAMPLE 3: Protocol C - Concept Explainer");
  console.log("═══════════════════════════════════════════════\n");

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContent([
    { text: SYSTEM_PROMPT },
    {
      text: "Explain how switching from FIFO to LIFO during a period of inflation affects Cost of Sales and Net Profit. Use a numerical example.",
    },
  ]);

  console.log("Explanation:\n", result.response.text());
}

// Example 4: Multi-turn conversation (testing then feedback)
async function exampleMultiTurnConversation() {
  console.log("\n═══════════════════════════════════════════════");
  console.log("EXAMPLE 4: Multi-turn Conversation");
  console.log("═══════════════════════════════════════════════\n");

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const chat = model.startChat();

  // Step 1: Student requests a question
  console.log("Step 1: Student requests an exam question...\n");

  let result = await chat.sendMessage([
    { text: SYSTEM_PROMPT },
    { text: "Give me a 20-mark question on inventory valuation methods." },
  ]);

  const agentResponse1 = result.response.text();
  console.log("Agent Response:\n", agentResponse1);

  // Step 2: Student attempts an answer
  console.log("\n\nStep 2: Student submits their answer...\n");

  result = await chat.sendMessage(
    `My answer:

Under FIFO, the cost of goods sold would be R45,000.
Under LIFO, the cost of goods sold would be R52,000.
This is because LIFO uses the most recent costs.`
  );

  const agentResponse2 = result.response.text();
  console.log("Agent Feedback:\n", agentResponse2);
}

// Run examples
async function main() {
  try {
    await exampleExamSimulation();
    await exampleProblemSolver();
    await exampleConceptExplainer();
    await exampleMultiTurnConversation();
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
