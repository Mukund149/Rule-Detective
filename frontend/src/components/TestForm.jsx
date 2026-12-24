import { useState } from 'react'
import { parseSequence } from '../sequence'

export default function TestForm({ test, left }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    if (pending || !left) return
    const { seq, error: invalid } = parseSequence(text)
    setError(invalid || '')
    if (invalid) return
    setPending(true)
    try {
      if (await test(seq)) setText('')
    } catch (e) {
      setError(e.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="seq">Sequence to test</label>
      <div className="row">
        <input
          id="seq"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="4, 8, 15"
          autoComplete="off"
          disabled={!left}
          readOnly={pending}
          aria-invalid={Boolean(error)}
          aria-describedby="seq-help"
        />
        <button className="primary" disabled={!left || pending}>{pending ? 'Testing…' : 'Test'}</button>
      </div>
      <p id="seq-help" className={error ? 'error' : 'hint'} role={error ? 'alert' : undefined}>
        {error || (left ? '1 to 8 whole numbers, 0 to 99, separated by commas or spaces.' : 'No tests left. You can still submit your answer.')}
      </p>
    </form>
  )
}
