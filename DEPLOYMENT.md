# Deployment Guide

This guide covers free deployment options for the Too Honest AI app.

## Option 1: Vercel (Recommended - Easiest)

Vercel is made by the creators of Next.js and offers the best integration.

### Steps:

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/too-honest-ai.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variable:**
   - In the Vercel project settings, go to "Environment Variables"
   - Add: `GROQ_API_KEY` = `your_groq_api_key_here`
   - Click "Save"

4. **Deploy:**
   - Click "Deploy"
   - Your app will be live in ~2 minutes!

Your app will be available at: `https://your-project-name.vercel.app`

**Benefits:**
- ✅ Free tier includes unlimited personal projects
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments on git push
- ✅ Preview deployments for pull requests

---

## Option 2: Netlify

### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository

3. **Configure Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Actually, for Next.js, use: `npm run build && npm run start` or use Netlify's Next.js plugin

4. **Add Environment Variable:**
   - Go to Site settings → Environment variables
   - Add: `GROQ_API_KEY` = `your_groq_api_key_here`

5. **Deploy:**
   - Click "Deploy site"

**Note:** For Next.js on Netlify, you may need to use the `@netlify/plugin-nextjs` plugin. Check Netlify's Next.js documentation.

---

## Option 3: Railway

### Steps:

1. **Push to GitHub**

2. **Deploy to Railway:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository

3. **Add Environment Variable:**
   - In project settings, go to "Variables"
   - Add: `GROQ_API_KEY` = `your_groq_api_key_here`

4. **Configure:**
   - Railway auto-detects Next.js
   - It will automatically build and deploy

**Note:** Railway's free tier includes $5/month credit, which should be enough for small apps.

---

## Option 4: Render

### Steps:

1. **Push to GitHub**

2. **Deploy to Render:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub
   - Click "New" → "Web Service"
   - Connect your repository

3. **Configure:**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: `Node`

4. **Add Environment Variable:**
   - In Environment section, add: `GROQ_API_KEY` = `your_groq_api_key_here`

5. **Deploy:**
   - Click "Create Web Service"

**Note:** Render's free tier spins down after 15 minutes of inactivity (takes ~30 seconds to wake up).

---

## Quick Comparison

| Platform | Free Tier | Auto Deploy | Ease of Use | Best For |
|----------|-----------|-------------|-------------|----------|
| **Vercel** | ✅ Unlimited | ✅ Yes | ⭐⭐⭐⭐⭐ | Next.js apps |
| **Netlify** | ✅ Generous | ✅ Yes | ⭐⭐⭐⭐ | Static + Serverless |
| **Railway** | ✅ $5 credit | ✅ Yes | ⭐⭐⭐⭐ | Full-stack apps |
| **Render** | ✅ Limited | ✅ Yes | ⭐⭐⭐ | Simple deployments |

## Recommendation

**Use Vercel** - It's the easiest and best option for Next.js apps. The free tier is generous and the deployment process is seamless.

---

## Important Notes

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Always set environment variables** in your hosting platform's dashboard
3. **Test locally first** before deploying
4. **Monitor usage** - Free tiers have limits, but they're usually sufficient for personal projects

