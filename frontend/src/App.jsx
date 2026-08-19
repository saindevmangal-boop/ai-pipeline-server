import { useEffect, useState } from 'react'
import { api } from './api'
import Header from './components/Header'
import Conduit from './components/Conduit'
import Playground from './components/Playground'
import EntryForm from './components/EntryForm'
import EntryList from './components/EntryList'

export default function App() {
  const [entries, setEntries] = useState([])
  const [stage, setStage] = useState('idle')
  const [listError, setListError] = useState('')

  useEffect(() => {
    api.listEntries().then(setEntries).catch((err) => setListError(err.message))
  }, [])

  async function handleCreateEntry(title, body) {
    setStage('input')
    await new Promise((r) => setTimeout(r, 150))
    setStage('enrich')
    try {
      const entry = await api.createEntry(title, body)
      setStage('store')
      setEntries((prev) => [entry, ...prev])
      setTimeout(() => setStage('idle'), 1200)
    } catch (err) {
      setStage('error')
      setTimeout(() => setStage('idle'), 1500)
      throw err
    }
  }

  async function handleDelete(id) {
    await api.deleteEntry(id)
    setEntries((prev) => prev.filter((e) => e._id !== id))
  }

  return (
    <div className="app">
      <Header />
      <div className="layout">
        <Conduit stage={stage} />
        <main className="content">
          <Playground />
          <EntryForm onCreate={handleCreateEntry} />
          {listError && <p className="error-text">{listError}</p>}
          <EntryList entries={entries} onDelete={handleDelete} />
        </main>
      </div>
    </div>
  )
}