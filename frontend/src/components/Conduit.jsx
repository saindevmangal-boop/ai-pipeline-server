const STAGES = [
  { key: 'input', label: 'Input' },
  { key: 'enrich', label: 'Enrich' },
  { key: 'store', label: 'Store' },
]

function nodeState(nodeKey, stage) {
  if (stage === 'error') return 'error'
  if (stage === nodeKey) return 'active'
  const doneAfter = {
    input: ['enrich', 'store', 'done'],
    enrich: ['store', 'done'],
    store: ['done'],
  }
  if (doneAfter[nodeKey]?.includes(stage)) return 'done'
  return 'idle'
}

export default function Conduit({ stage }) {
  return (
    <div className="conduit" aria-hidden="true">
      <div className="conduit-line" />
      {STAGES.map((s) => (
        <div className="conduit-node" key={s.key}>
          <span className={`node-dot node-${nodeState(s.key, stage)}`} />
          <span className="node-label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}