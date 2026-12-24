const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

// `detail` is a string, or an array of FastAPI validation objects.
function readDetail(detail) {
  if (Array.isArray(detail)) {
    return detail.map((d) => `${d.loc?.slice(1).join('.') || 'input'}: ${d.msg}`).join('; ')
  }
  return typeof detail === 'string' ? detail : ''
}

async function request(getToken, path, body, timeout = 20000) {
  let response, data
  try {
    const token = await getToken()
    response = await fetch(BASE + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(timeout),
    })
    data = await response.json().catch(() => null)
  } catch {
    throw new ApiError(0, 'No response from the server. Check your connection and that the backend is running, then try again.')
  }
  if (response.ok && data) return data
  const detail = readDetail(data?.detail)
  const message =
    response.status === 401
      ? 'Your sign-in was not accepted. Reload the page, or sign out and in again.'
      : `${detail || `Request failed (${response.status})`}. Try again, and check the backend log if it keeps happening.`
  throw new ApiError(response.status, message)
}

export const createGame = (getToken, tier) => request(getToken, '/games/', { tier })
export const getGame = (getToken, id) => request(getToken, `/games/${id}`)
export const testSequence = (getToken, id, seq) => request(getToken, `/games/${id}/query`, { seq })
export const submitCode = (getToken, id, code) => request(getToken, `/games/${id}/submit`, { code }, 90000)
// Change this if the backend route is not under the /games router.
export const listGames = (getToken) => request(getToken, '/games/gamelist')
