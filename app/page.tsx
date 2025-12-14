'use client'

import { useState } from 'react'

type Relationship = 'Friend' | 'Coworker' | 'Manager' | 'Client'
type Tone = 'Very direct' | 'Balanced' | 'Gentle'

interface RewriteResponse {
  rewritten: string
  explanation: string
}

export default function Home() {
  const [input, setInput] = useState('')
  const [relationship, setRelationship] = useState<Relationship>('Friend')
  const [tone, setTone] = useState<Tone>('Balanced')
  const [output, setOutput] = useState<RewriteResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleRewrite = async () => {
    if (!input.trim()) {
      alert('Please enter some text to rewrite')
      return
    }

    setLoading(true)
    setOutput(null)
    setCopied(false)

    try {
      const response = await fetch('/api/rewrite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: input,
          relationship,
          tone,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to rewrite text')
      }

      const data: RewriteResponse = await response.json()
      setOutput(data)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to rewrite text. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!output) return

    try {
      await navigator.clipboard.writeText(output.rewritten)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
      alert('Failed to copy to clipboard')
    }
  }

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Too Honest AI</h1>
          <p className="text-gray-600">
            Rewrite brutally honest statements into truthful but socially survivable versions
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label htmlFor="input" className="block text-sm font-medium text-gray-700 mb-2">
                Your honest message
              </label>
              <textarea
                id="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter your brutally honest statement here..."
                className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="relationship" className="block text-sm font-medium text-gray-700 mb-2">
                  Relationship
                </label>
                <select
                  id="relationship"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as Relationship)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Friend">Friend</option>
                  <option value="Coworker">Coworker</option>
                  <option value="Manager">Manager</option>
                  <option value="Client">Client</option>
                </select>
              </div>

              <div>
                <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-2">
                  Tone
                </label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Very direct">Very direct</option>
                  <option value="Balanced">Balanced</option>
                  <option value="Gentle">Gentle</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleRewrite}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Processing...' : 'Make it survivable'}
            </button>
          </div>

          {/* Output Section */}
          {output && (
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Rewritten Message</h2>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors text-sm font-medium"
                >
                  {copied ? '✓ Copied!' : 'Copy'}
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-gray-800 whitespace-pre-wrap">{output.rewritten}</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">What changed: </span>
                  {output.explanation}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Preserves truth • No fake positivity • Human tone</p>
        </div>
      </div>
    </main>
  )
}

