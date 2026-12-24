import { MAX_QUERIES } from '../useCase'
import CodeEditor from './CodeEditor'
import EvidenceLog from './EvidenceLog'
import SubmitPanel from './SubmitPanel'
import TestForm from './TestForm'

export default function Investigation({ c }) {
  const { game } = c
  const left = Math.max(0, MAX_QUERIES - game.used)
  const missing = game.used - game.log.length

  return (
    <>
      <div className="meter">
        <h1>Tier {game.tier} case</h1>
        <p role="status"><strong>{left}</strong> of {MAX_QUERIES} tests left</p>
        <div className="ticks" aria-hidden="true">
          {Array.from({ length: MAX_QUERIES }, (_, i) => <i key={i} className={i < left ? 'on' : ''} />)}
        </div>
      </div>
      {game.tier === 4 && <p>Tier 4: about 3% of answers are deliberately wrong.</p>}
      <div className="bench">
        <section aria-label="Tests">
          <TestForm test={c.test} left={left} />
          <EvidenceLog log={game.log} />
          {missing > 0 && (
            <p>{missing} earlier {missing === 1 ? 'test is' : 'tests are'} counted by the server but not saved in this browser.</p>
          )}
        </section>
        <section aria-label="Your answer">
          <CodeEditor value={game.draft} onChange={c.setDraft} />
          <SubmitPanel submit={c.submit} empty={!game.draft.trim()} />
        </section>
      </div>
    </>
  )
}
