import { SignInButton, SignUpButton } from '@clerk/react'
import Tiles from './Tiles'
import VerdictMark from './VerdictMark'

const EXAMPLE = [
  { seq: [5, 2], result: 'accepted' },
  { seq: [9, 40], result: 'rejected' },
  { seq: [12], result: 'accepted' },
  { seq: [31, 8], result: 'rejected' },
]

export default function SignedOut() {
  return (
    <div className="narrow">
      <h1>Find the hidden rule.</h1>
      <p>
        A secret rule accepts or rejects sequences of numbers. Test up to 25 sequences, work out the
        rule, then write it as a Python function. It is scored on 1000 sequences you have not seen.
      </p>
      <div className="actions">
        <SignUpButton mode="modal"><button className="primary">Sign up</button></SignUpButton>
        <SignInButton mode="modal"><button>Sign in</button></SignInButton>
      </div>
      <h2>A worked example</h2>
      <ul className="log">
        {EXAMPLE.map((e) => (
          <li key={e.seq.join()}>
            <Tiles {...e} />
            <VerdictMark result={e.result} />
          </li>
        ))}
      </ul>
      <p>
        The made-up rule here: at least one number, spelled out in English, contains the letter “w”
        (two, twelve). It is deliberately silly and is not one of the game’s rules.
      </p>
    </div>
  )
}
