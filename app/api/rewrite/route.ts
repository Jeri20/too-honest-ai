import { NextRequest, NextResponse } from 'next/server'

// Using Groq API (free tier available)
const GROQ_API_KEY = process.env.GROQ_API_KEY
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

type Relationship = 'Friend' | 'Coworker' | 'Manager' | 'Client'
type Tone = 'Very direct' | 'Balanced' | 'Gentle'

function getToneInstructions(tone: Tone): string {
  switch (tone) {
    case 'Very direct':
      return 'Be direct and clear while still being socially appropriate. Minimize softening but remove harshness.'
    case 'Balanced':
      return 'Find a middle ground between honesty and diplomacy. Preserve the core message while making it palatable.'
    case 'Gentle':
      return 'Use softer language and framing while maintaining truth. Add context and understanding to reduce impact.'
    default:
      return 'Find a balanced approach.'
  }
}

function getRelationshipContext(relationship: Relationship): string {
  switch (relationship) {
    case 'Friend':
      return 'This is a friend, so you can be more casual and personal, but still avoid unnecessary hurt.'
    case 'Coworker':
      return 'This is a coworker, so maintain professionalism while being direct and clear.'
    case 'Manager':
      return 'This is a manager, so be respectful and professional, framing feedback constructively.'
    case 'Client':
      return 'This is a client, so be diplomatic and professional, maintaining a positive working relationship.'
    default:
      return 'Maintain appropriate professional boundaries.'
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text, relationship, tone } = await request.json()

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      )
    }

    if (!GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'Groq API key not configured. Please get a free API key from https://console.groq.com' },
        { status: 500 }
      )
    }

    const systemPrompt = `You are a communication expert who rewrites brutally honest statements into truthful but socially survivable versions.

CRITICAL RULES:
1. PRESERVE TRUTH: Never change the core meaning or facts. The rewritten version must convey the same essential message.
2. NO FAKE POSITIVITY: Do not add false compliments, empty reassurances, or sugar-coating that distorts reality.
3. REDUCE EMOTIONAL SHARPNESS: Remove harsh language, personal attacks, and inflammatory phrasing while keeping the honest core.
4. HUMAN TONE: Write naturally, as a real person would speak. Avoid corporate jargon or overly formal language.
5. CONTEXT AWARENESS: Consider the relationship and tone preferences provided.

Your output must be in JSON format with two fields:
- "rewritten": The rewritten message
- "explanation": A one-sentence explanation of what changed (e.g., "Removed accusatory language and framed as observation" or "Softened harsh adjectives while preserving the core feedback")`

    const userPrompt = `Relationship: ${relationship}
Tone preference: ${tone}

${getRelationshipContext(relationship as Relationship)}
${getToneInstructions(tone as Tone)}

Original message:
${text}

Rewrite this message following all the rules above. Return ONLY valid JSON with "rewritten" and "explanation" fields.`

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // Free model on Groq
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Groq API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to process request with AI service. Please check your API key.' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content

    if (!content) {
      return NextResponse.json(
        { error: 'No response from AI service' },
        { status: 500 }
      )
    }

    try {
      const parsed = JSON.parse(content)
      
      if (!parsed.rewritten || !parsed.explanation) {
        return NextResponse.json(
          { error: 'Invalid response format from AI service' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        rewritten: parsed.rewritten,
        explanation: parsed.explanation,
      })
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      return NextResponse.json(
        { error: 'Failed to parse AI response' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('API route error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

