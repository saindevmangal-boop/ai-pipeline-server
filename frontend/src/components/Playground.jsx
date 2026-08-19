import { useState } from 'react'
import { api } from '../api'

export default function Playground() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSend(e) {
    e.preventDefault()
    if (!prompt.trim()) return
    setLoading(true)
    setError('')
    setResult('')
    try {
      const data = await api.generate(prompt)
      setResult(data.result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Playground</h2>
        <span className="panel-hint">Raw prompt → Claude, no storage</span>
      </div>
      <form onSubmit={handleSend} className="playground-form">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask the model something…"
          rows={3}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send'}
        </button>
      </form>
      {error && <p className="error-text">{error}</p>}
      {result && <pre className="result-box">{result}</pre>}
    </section>
  )
}