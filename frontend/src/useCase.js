import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '@clerk/react'
import * as api from './api'
import * as store from './storage'

export const MAX_QUERIES = 25

// Owns the current game: restoring, testing, submitting and saving it.
export function useCase(userId) {
  const { getToken } = useAuth()
  const token = useRef(getToken)
  useEffect(() => {
    token.current = getToken
  }, [getToken])

  const [game, setGame] = useState(null) // { id, tier, used, status, log, draft, score }
  const [loading, setLoading] = useState(() => store.loadActiveId(userId) !== null)
  const [loadError, setLoadError] = useState('')
  const [notice, setNotice] = useState('')
  const busy = useRef(false)

  const patch = useCallback(
    (change) =>
      setGame((g) => {
        if (!g) return g
        const next = { ...g, ...change(g) }
        store.saveRecord(userId, next.id, { log: next.log, draft: next.draft, score: next.score })
        return next
      }),
    [userId],
  )

  const forget = useCallback(
    (id, message = '') => {
      store.clearGame(userId, id)
      setGame(null)
      setNotice(message)
    },
    [userId],
  )

  const gone = 'That game no longer exists on the server. Choose a tier to start a new one.'

  const restore = useCallback(async () => {
    const id = store.loadActiveId(userId)
    if (id === null) return
    setLoading(true)
    setLoadError('')
    try {
      const data = await api.getGame(token.current, id)
      setGame({ ...store.loadRecord(userId, id), id, tier: data.tier, used: data.queries_used, status: data.status })
    } catch (error) {
      if (error.status === 404) forget(id, gone)
      else setLoadError(error.message)
    } finally {
      setLoading(false)
    }
  }, [userId, forget])

  useEffect(() => {
    // Deferred so that no state changes synchronously inside the effect.
    const timer = setTimeout(restore)
    return () => clearTimeout(timer)
  }, [restore])

  async function start(tier) {
    const data = await api.createGame(token.current, tier)
    store.saveActiveId(userId, data.game_id)
    const fresh = { log: [], draft: store.STARTER, score: null }
    store.saveRecord(userId, data.game_id, fresh)
    setNotice('')
    setGame({ ...fresh, id: data.game_id, tier: data.tier, used: 0, status: data.status })
  }

  // After a failed request the server may have acted anyway, so ask it.
  async function recover(error) {
    if (error.status === 404) return forget(game.id, gone)
    try {
      const data = await api.getGame(token.current, game.id)
      patch(() => ({ used: data.queries_used, status: data.status }))
    } catch {
      // Keep the original error on screen.
    }
    throw error
  }

  async function exclusive(action) {
    if (busy.current) return false
    busy.current = true
    try {
      await action()
      return true
    } catch (error) {
      await recover(error)
      return false
    } finally {
      busy.current = false
    }
  }

  const test = (seq) =>
    exclusive(async () => {
      const data = await api.testSequence(token.current, game.id, seq)
      patch((g) => ({
        used: data.queries_used,
        log: [{ n: data.queries_used, seq, result: data.result }, ...g.log],
      }))
    })

  const submit = () =>
    exclusive(async () => {
      const data = await api.submitCode(token.current, game.id, game.draft)
      patch(() => ({ status: data.status, score: data.percentage }))
    })

  return {
    game, loading, loadError, notice, restore, start, test, submit,
    setDraft: (draft) => patch(() => ({ draft })),
    newCase: () => forget(game.id),
  }
}
