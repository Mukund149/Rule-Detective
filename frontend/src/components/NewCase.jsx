import { useState } from 'react'

const TIERS = [
  [1, 'The easiest rules.'],
  [2, 'Harder than tier 1.'],
  [3, 'Harder than tier 2.'],
  [4, 'Tier 3 difficulty, but about 3% of answers are deliberately wrong. Repeating a sequence gives the same answer.'],
]

export default function NewCase({ start, notice }) {
  const [pending, setPending] = useState(null)
  const [error, setError] = useState('')

  async function choose(tier) {
    setPending(tier)
    setError('')
    try {
      await start(tier)
    } catch (e) {
      setError(e.message)
      setPending(null)
    }
  }

  return (
    <div className="narrow">
      <h1>Open a new case</h1>
      {notice && <p role="status">{notice}</p>}
      <p>Choose a difficulty. You get 25 tests and one submission.</p>
      <ul className="tiers">
        {TIERS.map(([tier, text]) => (
          <li key={tier}>
            <button disabled={pending !== null} onClick={() => choose(tier)}>
              <strong>{pending === tier ? 'Opening…' : `Tier ${tier}`}</strong>
              <span>{text}</span>
            </button>
          </li>
        ))}
      </ul>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}
