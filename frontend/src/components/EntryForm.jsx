import { useState } from 'react'

export default function EntryForm({ onCreate }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    setLoading(true)
    setError('')
    try {
      await onCreate(title, body)
      setTitle('')
      setBody('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>New entry</h2>
        <span className="panel-hint">Auto-tagged and summarized on save</span>
      </div>
      <form onSubmit={handleSubmit} className="entry-form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Body"
          rows={3}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Enriching…' : 'Save entry'}
        </button>
      </form>
      {error && <p className="error-text">{error}</p>}
    </section>
  )
}