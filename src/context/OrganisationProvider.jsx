import { useCallback, useEffect, useMemo, useState } from 'react'
import { getMemberships } from '../api/auth.js'
import { organisation } from '../api/client.js'
import { createOrganisation } from '../api/organisations.js'
import { useAuth } from '../hooks/useAuth.js'
import { OrganisationContext } from './organisationContext.js'

const byName = (a, b) => a.organisation.name.localeCompare(b.organisation.name)

// Knows which organisations the signed-in user belongs to and which one they are working in.
// The chosen organisation's ref_id is saved with organisation.set(), and the API client sends it
// as X-Organisation on every request.
export default function OrganisationProvider({ children }) {
  const { user } = useAuth()
  const [memberships, setMemberships] = useState([])
  const [selectedRefId, setSelectedRefId] = useState(() => organisation.get())
  // the id of the user whose memberships we have loaded, so we can tell "not loaded yet" from "has none"
  const [loadedFor, setLoadedFor] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!user) return undefined
    let cancelled = false
    getMemberships()
      .then((list) => {
        if (cancelled) return
        const saved = organisation.get()
        let chosen = list.find((m) => m.organisation.ref_id === saved)?.organisation.ref_id ?? null
        // one organisation: no need to ask. Several or none: the user chooses or creates one.
        if (!chosen && list.length === 1) chosen = list[0].organisation.ref_id
        if (chosen) organisation.set(chosen)
        else organisation.clear()
        setMemberships(list)
        setSelectedRefId(chosen)
        setFailed(false)
        setLoadedFor(user.id)
      })
      .catch(() => {
        if (cancelled) return
        setFailed(true)
        setLoadedFor(user.id)
      })
    return () => {
      cancelled = true
      // signing out, a different user or a reload: whatever we had is stale until the next load finishes
      setLoadedFor(null)
    }
  }, [user, attempt])

  const select = useCallback((refId) => {
    organisation.set(refId)
    setSelectedRefId(refId)
  }, [])

  const create = useCallback(
    async (name) => {
      const membership = await createOrganisation(name)
      setMemberships((list) => [...list, membership].sort(byName))
      select(membership.organisation.ref_id)
    },
    [select],
  )

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  const current = user ? (memberships.find((m) => m.organisation.ref_id === selectedRefId) ?? null) : null
  const loading = Boolean(user) && loadedFor !== user.id

  const value = useMemo(
    () => ({ memberships, current, loading, failed, select, create, reload }),
    [memberships, current, loading, failed, select, create, reload],
  )
  return <OrganisationContext.Provider value={value}>{children}</OrganisationContext.Provider>
}
