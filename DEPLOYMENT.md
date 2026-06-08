# Deployment Guide: MANCOSA Tutoring Agent on Replit

This guide will walk you through deploying your tutoring agent on **Replit** with a free tier.

## Why Replit?

✅ **Free tier** - No credit card required  
✅ **One-click deployment** - Automatic setup  
✅ **Always-on hosting** - Your agent runs 24/7 on the free tier  
✅ **Zero configuration** - Replit handles everything  
✅ **Browser-based IDE** - Code and run from anywhere  

---

## Step 1: Create a Replit Account

1. Go to [replit.com](https://replit.com)
2. Click **Sign Up**
3. Create an account (Gmail, GitHub, or email)
4. Verify your email

---

## Step 2: Import Your Project to Replit

### Option A: Import from GitHub (Recommended)

1. Push your project to GitHub (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/mancosa-tutoring-agent.git
   git push -u origin main
   ```

2. In Replit, click **Create** → **Import from GitHub**
3. Paste your repository URL
4. Click **Import**

### Option B: Manual Upload

1. In Replit, click **Create** → **Import from URL**
2. Upload your project files
3. Wait for files to sync

---

## Step 3: Configure Environment Variables

1. In your Replit project, click **Secrets** (the lock icon) in the left sidebar
2. Add your Anthropic API key:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** Your actual API key from [console.anthropic.com](https://console.anthropic.com)
3. Click **Add Secret**

To get your Anthropic API key:
- Go to [console.anthropic.com](https://console.anthropic.com)
- Sign in or create an account
- Navigate to the **API Keys** section
- Create a new API key
- Copy and paste it into Replit Secrets

---

## Step 4: Install Dependencies & Build

When you first create the Replit project, it automatically runs:

```bash
npm install
npm run build
```

If it doesn't, manually run:
1. Click the **Shell** tab at the bottom
2. Run:
   ```bash
   npm install
   npm run build
   ```

---

## Step 5: Run Your Agent

Click the **Run** button (green play icon) at the top of your Replit window.

You should see:
```
MANCOSA Tutoring Agent running on http://localhost:3000
```

A browser tab will automatically open with your agent's web interface.

---

## Step 6: Access Your Agent

Once running, you can access your agent at:

- **Replit URL:** Your Replit project has a unique URL (shown in the browser tab)
- **Public Link:** Replit generates a shareable public URL automatically

To share with others:
1. Click the **Share** button in Replit
2. Copy the **Public URL**
3. Share it with your students

---

## Interacting with Your Agent

### Three Protocols

#### Protocol A: Exam Simulation
```
You: "Give me a 20-mark exam question on asset disposal with trial balance adjustments"

Agent: [Generates detailed MANCOSA-style question and waits for your answer]
```

#### Protocol B: Problem Solving
```
You: "I have equipment at R50,000 with accumulated depreciation of R12,000. 
It sold for R35,000. Calculate profit/loss on disposal."

Agent: [Breaks down: Required Action → Conceptual Logic → Numerical Execution]
```

#### Protocol C: Concept Explanation
```
You: "How does switching from FIFO to LIFO during inflation affect Cost of Sales?"

Agent: [Provides structured If-Then framework with examples]
```

---

## Keeping Your Agent Running 24/7

Replit's free tier includes **always-on** hosting. Your agent will:
- Stay online even when you close the browser
- Respond to requests from anywhere
- Never require a restart

However, Replit may pause inactive projects after 1 hour. To keep it alive:
- Use the **Always On** feature (paid tier) for guaranteed uptime
- Or, have students access it regularly
- Or, use an external pinger service (e.g., UptimeRobot) to keep it active

---

## Troubleshooting

### "API Key not found"
1. Check that you added `ANTHROPIC_API_KEY` to Replit **Secrets**
2. Restart your project (click **Run** again)
3. Verify the API key is valid at [console.anthropic.com](https://console.anthropic.com)

### "Module not found"
Run in the Shell:
```bash
npm install
npm run build
```

### "Port already in use"
Replit assigns ports automatically. Just click **Run** again.

### Slow responses
- The agent uses Claude Opus 4.8 for maximum quality
- First response takes ~5-10 seconds (normal for LLMs)
- Subsequent responses are faster due to conversation caching

---

## Customizing Your Agent

### Change the Model
Edit `src/server.ts`, line 56:
```typescript
model: "claude-opus-4-8",  // Change to claude-sonnet-4-6 or claude-haiku-4-5
```

Then rebuild:
```bash
npm run build
npm start
```

### Customize the Web Interface
Edit `public/index.html` to:
- Change colors
- Add your branding
- Modify the welcome message
- Add buttons for Protocol-specific prompts

---

## Next Steps

1. **Share with students** — Use your Replit public URL
2. **Gather feedback** — Monitor how students interact with it
3. **Iterate** — Update the system prompt in `src/server.ts` based on feedback
4. **Scale** — If you outgrow Replit's free tier, deploy to Render or Railway

---

## Upgrade Options (When Needed)

If you outgrow Replit's free tier:

### **Render** (render.com)
- Free tier for Node.js apps
- Simple deployment via GitHub
- Good for 500MB memory limit

### **Railway** (railway.app)
- Generous free tier ($5/month credit)
- Better for heavier workloads
- Easy GitHub integration

---

## Support

For issues:
1. Check the **Replit docs** — [docs.replit.com](https://docs.replit.com)
2. Check the **Anthropic API docs** — [docs.anthropic.com](https://docs.anthropic.com)
3. Contact the **Anthropic community** on Discord

---

**Happy tutoring!** 📚✅
