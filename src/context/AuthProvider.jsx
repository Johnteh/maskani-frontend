import { useCallback, useEffect, useMemo, useState } from 'react'
import { getMe, login, register } from '../api/auth.js'
import { organisation, tokens } from '../api/client.js'
import { AuthContext } from './authContext.js'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // true while we check a saved token with the backend, so a refresh does not flash the sign-in page
  const [loading, setLoading] = useState(() => Boolean(tokens.get()))

  useEffect(() => {
    if (!tokens.get()) return undefined
    let cancelled = false
    getMe()
      .then((me) => {
        if (!cancelled) setUser(me)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // the API client fires this when the refresh token no longer works
  useEffect(() => {
    const onExpired = () => setUser(null)
    window.addEventListener('auth:expired', onExpired)
    return () => window.removeEventListener('auth:expired', onExpired)
  }, [])

  const signIn = useCallback(async (phone, password) => {
    const { access, refresh } = await login(phone, password)
    tokens.set({ access, refresh })
    setUser(await getMe())
  }, [])

  const signUp = useCallback(async (fields) => {
    const { user: created, access, refresh } = await register(fields)
    tokens.set({ access, refresh })
    setUser(created)
  }, [])

  const signOut = useCallback(() => {
    tokens.clear()
    organisation.clear()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut }), [user, loading, signIn, signUp, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
