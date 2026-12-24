export default function VerdictMark({ result }) {
  return (
    <span className={`mark ${result}`}>
      <span aria-hidden="true">{result === 'accepted' ? '✓' : '✕'}</span>
      {result === 'accepted' ? 'Accepted' : 'Rejected'}
    </span>
  )
}
