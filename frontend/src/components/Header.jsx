import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Header() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false
    async function check() {
      try {
        await api.health()
        if (!cancelled) setStatus('up')
      } catch {
        if (!cancelled) setStatus('down')
      }
    }
    check()
    const interval = setInterval(check, 10000)
    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  const label =
    status === 'up' ? 'Backend live' : status === 'down' ? 'Backend unreachable' : 'Checking…'

  return (
    <header className="header">
      <div className="header-title">
        <span className="eyebrow">server-side</span>
        <h1>Pipeline Console</h1>
      </div>
      <div className={`status status-${status}`}>
        <span className="status-dot" />
        {label}
      </div>
    </header>
  )
}