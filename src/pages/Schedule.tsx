import React, { useState } from 'react'

type Match = {
  id: number
  date: string
  home: string
  away: string
  report?: string
}

export default function Schedule() {
  const [matches, setMatches] = useState<Match[]>([
    { id: 1, date: '2025-10-12 18:00', home: 'Rangers', away: 'Tigers' },
    { id: 2, date: '2025-10-19 20:00', home: 'Rangers', away: 'Lions' },
  ])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [report, setReport] = useState('')

  function submitReport(e: React.FormEvent) {
    e.preventDefault()
    if (selectedId == null || !report.trim()) return
    setMatches((m) => m.map((mm) => (mm.id === selectedId ? { ...mm, report: report.trim() } : mm)))
    setReport('')
  }

  return (
    <div>
      <h2>Match Schedule & Reports</h2>
      <ul>
        {matches.map((m) => (
          <li key={m.id} style={{ marginBottom: 8 }}>
            <strong>
              {m.home} vs {m.away}
            </strong>{' '}
            <em>({m.date})</em>
            {m.report && (
              <div style={{ marginTop: 4, padding: 8, background: '#f8f8f8' }}>
                <strong>Match report:</strong>
                <div>{m.report}</div>
              </div>
            )}
            <div style={{ marginTop: 4 }}>
              <button onClick={() => setSelectedId(m.id)}>Write/View report</button>
            </div>
          </li>
        ))}
      </ul>

      {selectedId != null && (
        <section style={{ marginTop: 12 }}>
          <h3>Submit Match Report</h3>
          <form onSubmit={submitReport}>
            <textarea value={report} onChange={(e) => setReport(e.target.value)} rows={4} />
            <div style={{ marginTop: 8 }}>
              <button type="submit">Submit</button>{' '}
              <button type="button" onClick={() => setSelectedId(null)}>
                Close
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  )
}
