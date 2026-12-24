import { useState } from 'react'
import Tiles from './Tiles'
import VerdictMark from './VerdictMark'

export default function EvidenceLog({ log }) {
  const [filter, setFilter] = useState('all')
  const shown = log.filter((e) => filter === 'all' || e.result === filter)
  const count = (f) => (f === 'all' ? log.length : log.filter((e) => e.result === f).length)

  return (
    <>
      <div className="log-head">
        <h2>Evidence log</h2>
        <div role="group" aria-label="Filter by result">
          {['all', 'accepted', 'rejected'].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)} {count(f)}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <ol className="log" reversed>
          {shown.map((e) => (
            <li key={e.n}>
              <span className="num">{e.n}</span>
              <Tiles seq={e.seq} result={e.result} />
              <VerdictMark result={e.result} />
            </li>
          ))}
        </ol>
      ) : (
        <p className="hint">{log.length ? `No ${filter} sequences yet.` : 'Nothing logged yet. Test a sequence to start.'}</p>
      )}
    </>
  )
}
