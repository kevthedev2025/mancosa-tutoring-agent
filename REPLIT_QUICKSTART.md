# REPLIT DEPLOYMENT - Quick Start (5 Minutes)

## TL;DR - Deploy in 3 Steps

### 1️⃣ Create Replit Account
Go to [replit.com](https://replit.com) and sign up (free)

### 2️⃣ Import This Project
Click **Create → Import from GitHub** and paste:
```
https://github.com/YOUR-USERNAME/mancosa-tutoring-agent
```

*(Or upload files manually)*

### 3️⃣ Add Your Gemini API Key
Click **Secrets** (lock icon) and add:
- **Key:** `GOOGLE_API_KEY`
- **Value:** Your key from [aistudio.google.com](https://aistudio.google.com/apikey)

Then click **Run** 🚀

---

## That's It!

Your agent is now live at a unique Replit URL. Share it with your students!

---

## What You Get

- **Web Dashboard** - Beautiful chat interface (no coding needed)
- **Always-On** - Runs 24/7 on free tier
- **Shareable** - One URL for all students
- **Gemini 2.0** - Latest Google AI model for reasoning
- **No Setup** - Replit handles everything

---

## Getting Your Gemini API Key

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click **Create API Key** → **Create API key in a new project**
4. Copy the API key (starts with `AIza...`)
5. Paste into Replit **Secrets** as `GOOGLE_API_KEY`

**⚠️ Never share your API key!**
**💰 Gemini API is free for most use cases** (see [pricing](https://ai.google.dev/pricing))

---

## How Students Use It

- Open the Replit link in browser
- Ask questions:
  - *"Give me a 20-mark exam question"*
  - *"Solve this trial balance problem..."*
  - *"Explain LIFO vs FIFO"*
- Get instant, detailed tutoring responses

---

## If You Have Issues

### "API Key not found"
→ Check **Secrets** has `ANTHROPIC_API_KEY` set correctly

### "Module not found"
→ Click **Shell** and run: `npm install && npm run build`

### "Won't start"
→ Click **Run** button again, or restart from the **Menu**

---

## Upgrade Later

If you need more power:
- **Railway** - Better for heavy use
- **Render** - Free tier with more resources
- See `DEPLOYMENT.md` for full options

---

**Ready? Go to [replit.com](https://replit.com) now!** 🚀
