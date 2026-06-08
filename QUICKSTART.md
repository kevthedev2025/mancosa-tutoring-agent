# Quick Start Guide

## 1. Install Dependencies
```bash
npm install
```

## 2. Set Your API Key
```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

Or create a `.env` file:
```
ANTHROPIC_API_KEY=your-api-key-here
```

## 3. Build the Project
```bash
npm run build
```

## 4. Start the Agent
```bash
npm start
```

You'll see the interactive prompt:
```
═══════════════════════════════════════════════════════════
   MANCOSA BCom Financial Accounting Tutoring Agent
   Exam Preparation & Problem Solving
═══════════════════════════════════════════════════════════

Welcome! I'm your dedicated tutoring agent for MANCOSA BCom Financial Accounting.
You can ask me to: test you (Protocol A), solve problems (Protocol B),
or explain concepts (Protocol C). Type 'reset' to clear conversation, 'exit' to quit.

You: 
```

## 5. Try These Commands

### Protocol A: Get an Exam Question
```
You: Give me a 20-mark exam question on asset disposal with ledger calculations.
```

### Protocol B: Solve a Problem
```
You: I have equipment purchased for R50,000 with accumulated depreciation of R12,000. 
It was sold for R35,000 on 30 June. Calculate the profit/loss on disposal.
```

### Protocol C: Learn a Concept
```
You: Explain FIFO vs LIFO impact on Cost of Sales during inflation.
```

## 6. Special Commands
- Type `reset` — Clear conversation history and start fresh
- Type `exit` — Quit the agent

## Running Examples (Optional)
To see example usage patterns:
```bash
npm run build
npx ts-node src/example-usage.ts
```

## What the Agent Does

✅ **Generates exam-style questions** with complex financial scenarios  
✅ **Solves accounting problems** step-by-step with scaffolded learning  
✅ **Explains concepts** with numerical examples and frameworks  
✅ **Provides feedback** on your answers with error identification  
✅ **Maintains conversation context** across multiple turns  

## Supported Topics
- Asset Disposal & Ledger Accounts
- Depreciation Calculations
- Financial Statement Construction
- Inventory Valuations (FIFO/LIFO)
- Cost of Sales Analysis
- Statement of Financial Position
- Statement of Comprehensive Income
- Management Accounting Ratios

---

**You're ready! Start studying now.** 📚
