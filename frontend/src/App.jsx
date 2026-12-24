import { Show, UserButton, useAuth } from '@clerk/react'
import SignedOut from './components/SignedOut'
import Workspace from './components/Workspace'

function App() {
  const { isLoaded, userId } = useAuth()

  return (
    <>
      <header className="masthead">
        <span className="brand">Rule Detective</span>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <main>
        {!isLoaded && <p role="status">Checking your sign-in… If this stays, reload the page.</p>}
        <Show when="signed-out">
          <SignedOut />
        </Show>
        <Show when="signed-in">{userId && <Workspace key={userId} userId={userId} />}</Show>
      </main>
    </>
  )
}

export default App
