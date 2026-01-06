# Too Honest AI

A Next.js web app that rewrites brutally honest statements into truthful but socially survivable versions. It preserves meaning while reducing emotional sharpness and maintaining a human tone.

## Features

- **Truth Preservation**: Maintains the core message without adding fake positivity
- **Context-Aware**: Adjusts tone based on relationship (Friend, Coworker, Manager, Client)
- **Tone Control**: Choose between Very direct, Balanced, or Gentle approaches
- **Clean UI**: Minimal, responsive design built with Tailwind CSS
- **Copy to Clipboard**: Easy sharing of rewritten messages

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Create a `.env.local` file in the root directory
   - Add your Groq API key:
     ```
     GROQ_API_KEY=your_groq_api_key_here
     ```
   - Get a FREE API key from [Groq Console](https://console.groq.com/keys)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter your brutally honest statement in the textarea
2. Select the relationship context (Friend, Coworker, Manager, or Client)
3. Choose your preferred tone (Very direct, Balanced, or Gentle)
4. Click "Make it survivable"
5. Review the rewritten message and explanation
6. Copy the result to your clipboard if needed

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Groq API** (Llama 3.1 - Free tier available)

## Project Structure

```
├── app/
│   ├── api/
│   │   └── rewrite/
│   │       └── route.ts      # API endpoint for text rewriting
│   ├── globals.css           # Global styles with Tailwind
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page component
├── .env.example              # Environment variables template
└── package.json              # Dependencies
```

## How It Works

The app uses Groq's Llama 3.1 model (free tier) with a carefully crafted system prompt that enforces:
- Truth preservation (no distortion of facts)
- No fake positivity (no empty reassurances)
- Reduced emotional sharpness (removes harshness)
- Human tone (natural, conversational language)

The user's input, relationship context, and tone preference are all factored into the rewriting process.

## check it out at
[Too honest](https://too-honest-ai.vercel.app/)

