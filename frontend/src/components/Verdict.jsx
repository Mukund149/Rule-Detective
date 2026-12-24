export default function Verdict({ game, newCase }) {
  return (
    <div className="narrow">
      <h1>Verdict: tier {game.tier}</h1>
      {game.score === null ? (
        <p>This game is closed, but its score isn’t saved in this browser and the server can’t send it again.</p>
      ) : (
        <>
          <p className="score">{game.score}%</p>
          <p>Share of 1000 unseen sequences your function judged correctly. About 50% is what guessing gets.</p>
          {game.score === 0 && (
            <p>0% usually means the code crashed, timed out or didn’t define <code>accepts</code>.</p>
          )}
        </>
      )}
      <button className="primary" onClick={newCase}>Start a new game</button>
      {game.draft && (
        <>
          <h2>Your code</h2>
          <pre>{game.draft}</pre>
        </>
      )}
    </div>
  )
}
