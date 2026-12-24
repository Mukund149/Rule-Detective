import { useRef, useState } from 'react'

export default function SubmitPanel({ submit, empty }) {
  const dialog = useRef(null)
  const [scoring, setScoring] = useState(false)
  const [error, setError] = useState('')

  async function confirm() {
    dialog.current.close()
    setScoring(true)
    setError('')
    try {
      if (!(await submit())) setError('Another request was still running. Submit again.')
    } catch (e) {
      setError(e.message)
    } finally {
      setScoring(false)
    }
  }

  return (
    <>
      <button className="primary" disabled={scoring || empty} onClick={() => dialog.current.showModal()}>
        {scoring ? 'Scoring…' : 'Submit answer'}
      </button>
      {scoring && (
        <div role="status">
          <progress aria-label="Scoring your answer" />
          <p>Scoring on 1000 sequences. This can take more than 10 seconds, so keep this page open.</p>
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <dialog ref={dialog} aria-labelledby="confirm-title">
        <h2 id="confirm-title">Submit your answer?</h2>
        <p>This is final. It ends the game and you can’t test or edit afterwards.</p>
        <div className="actions">
          <button autoFocus onClick={() => dialog.current.close()}>Keep investigating</button>
          <button className="primary" onClick={confirm}>Submit answer</button>
        </div>
      </dialog>
    </>
  )
}
