// Saved per Clerk user and game. Storage can be blocked or full, so never let it throw.
const activeKey = (user) => `rule-detective:${user}:active`
const gameKey = (user, id) => `rule-detective:${user}:game:${id}`

export const STARTER = 'def accepts(seq):\n    return True'

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The game still works; it just will not survive a reload.
  }
}

export const loadActiveId = (user) => read(activeKey(user))
export const loadRecord = (user, id) => ({ log: [], draft: STARTER, score: null, ...read(gameKey(user, id)) })
export const saveRecord = (user, id, record) => write(gameKey(user, id), record)
export const saveActiveId = (user, id) => write(activeKey(user), id)

export function clearGame(user, id) {
  try {
    localStorage.removeItem(activeKey(user))
    localStorage.removeItem(gameKey(user, id))
  } catch {
    // Nothing to clear if storage is blocked.
  }
}
