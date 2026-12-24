import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '@clerk/react'
import { listGames } from '../api'

export default function History() {
  const { getToken } = useAuth()
  const token = useRef(getToken)
  const [games, setGames] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const data = await listGames(token.current)
      setGames(Array.isArray(data) ? data : data.games || [])
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(load)
    return () => clearTimeout(timer)
  }, [load])

  return (
    <div className="narrow">
      <h1>Past games</h1>
      {error ? (
        <>
          <p className="error" role="alert">{error}</p>
          <button onClick={load}>Try again</button>
        </>
      ) : !games ? (
        <p role="status">Loading your games…</p>
      ) : !games.length ? (
        <p>No finished games yet. Submit an answer and it will be listed here.</p>
      ) : (
        <ul className="log">
          {games.map((g) => (
            <li key={g.game_id}>
              <span>Game {g.game_id}, tier {g.tier}</span>
              <span className="hint">
                {/* The server stores UTC but may omit the zone. */}
                {g.created_at && new Date(g.created_at.replace(/(T[\d:.]+)$/, '$1Z')).toLocaleDateString()}
              </span>
              <span className="hint">{g.queries_used} tests</span>
              <strong>{g.percentage == null ? 'No score' : `${g.percentage}%`}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
