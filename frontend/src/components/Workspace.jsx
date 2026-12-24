import { useState } from 'react'
import { useCase } from '../useCase'
import History from './History'
import Investigation from './Investigation'
import NewCase from './NewCase'
import Verdict from './Verdict'

export default function Workspace({ userId }) {
  const c = useCase(userId)
  const [past, setPast] = useState(false)

  // The current case stays mounted (only hidden), so nothing in progress is lost.
  return (
    <>
      <nav aria-label="Sections">
        <button aria-pressed={!past} onClick={() => setPast(false)}>Current case</button>
        <button aria-pressed={past} onClick={() => setPast(true)}>Past games</button>
      </nav>
      {past && <History />}
      <div hidden={past}>
        <Current c={c} />
      </div>
    </>
  )
}

function Current({ c }) {

  if (c.loading) return <p role="status">Reopening your case…</p>
  if (c.loadError) {
    return (
      <div className="narrow">
        <p className="error" role="alert">{c.loadError}</p>
        <button className="primary" onClick={c.restore}>Try again</button>
      </div>
    )
  }
  if (!c.game) return <NewCase start={c.start} notice={c.notice} />
  if (c.game.status !== 'active') return <Verdict game={c.game} newCase={c.newCase} />
  return <Investigation key={c.game.id} c={c} />
}
