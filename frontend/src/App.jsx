
import { useState } from 'react'
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from '@clerk/react'
import Home from './components/Home'

function App() {
  const { getToken } = useAuth()
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function testBackend() {
    setLoading(true)
    setResult('')

    try {
      const token = await getToken()

      const response = await fetch('http://localhost:8000/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Request failed')
      }

      setResult(JSON.stringify(data, null, 2))
    } catch (error) {
      setResult(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <header>
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>

        <Show when="signed-in">
          <UserButton />

          <Home/>

          {/* <button onClick={testBackend} disabled={loading}>
            {loading ? 'Testing...' : 'Test Backend Connection'}
          </button> */}

          <pre>{result}</pre>
        </Show>
      </header>
    </div>
  )
}

export default App
