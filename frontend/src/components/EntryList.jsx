export default function EntryList({ entries, onDelete }) {
  if (entries.length === 0) {
    return (
      <section className="panel">
        <div className="panel-head">
          <h2>Entries</h2>
        </div>
        <p className="empty-text">No entries yet. Save one above to see it land here.</p>
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Entries</h2>
        <span className="panel-hint">{entries.length} total</span>
      </div>
      <ul className="entry-list">
        {entries.map((entry) => (
          <li className="entry-card" key={entry._id}>
            <div className="entry-card-head">
              <h3>{entry.title}</h3>
              <button
                className="delete-btn"
                onClick={() => onDelete(entry._id)}
                aria-label="Delete entry"
              >
                ×
              </button>
            </div>
            <p className="entry-body">{entry.body}</p>
            <p className="entry-summary">{entry.summary}</p>
            <div className="entry-meta">
              <span className="badge">{entry.category}</span>
              {entry.tags?.map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}