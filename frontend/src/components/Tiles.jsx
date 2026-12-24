export default function Tiles({ seq, result }) {
  return (
    <span className={`tiles ${result || ''}`}>
      {seq.map((n, i) => (
        <span className="tile" key={i}>{n}</span>
      ))}
    </span>
  )
}
