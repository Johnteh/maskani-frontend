// The one place that talks to the Django API. It adds the JWT and the X-Organisation header to
// requests, and refreshes an expired access token once before giving up.

const TOKENS_KEY = 'maskani.tokens'
const ORGANISATION_KEY = 'maskani.organisation'

export const tokens = {
  get() {
    try {
      return JSON.parse(localStorage.getItem(TOKENS_KEY))
    } catch {
      return null
    }
  },
  set(value) {
    localStorage.setItem(TOKENS_KEY, JSON.stringify(value))
  },
  clear() {
    localStorage.removeItem(TOKENS_KEY)
  },
}

// The ref_id of the organisation the user is working in, sent as X-Organisation.
export const organisation = {
  get: () => localStorage.getItem(ORGANISATION_KEY),
  set: (refId) => localStorage.setItem(ORGANISATION_KEY, refId),
  clear: () => localStorage.removeItem(ORGANISATION_KEY),
}

export class ApiError extends Error {
  constructor(status, data) {
    super(data?.detail || `Request failed (${status})`)
    this.status = status
    this.data = data
  }
}

// DRF reports validation errors as {field: ['message', ...]}. Returns {field: 'message message'}.
export function fieldErrors(error) {
  if (!(error instanceof ApiError) || !error.data || typeof error.data !== 'object') return {}
  return Object.fromEntries(
    Object.entries(error.data).map(([field, messages]) => [
      field,
      Array.isArray(messages) ? messages.join(' ') : String(messages),
    ]),
  )
}

// Thrown when the session cannot be renewed: there is no refresh token, or the backend rejected it.
class SessionExpiredError extends Error {}

function expireSession() {
  tokens.clear()
  window.dispatchEvent(new Event('auth:expired'))
}

let refreshing = null

// Several requests can fail at once; they all wait for one refresh instead of each starting their own.
function refreshAccessToken() {
  if (!refreshing) {
    refreshing = (async () => {
      const current = tokens.get()
      if (!current?.refresh) throw new SessionExpiredError('No refresh token')
      const response = await fetch('/api/v1/auth/token/refresh/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh: current.refresh }),
      })
      if (!response.ok) throw new SessionExpiredError('Refresh failed')
      const data = await response.json()
      // the backend rotates refresh tokens, so keep the new one when it sends one
      tokens.set({ access: data.access, refresh: data.refresh ?? current.refresh })
    })().finally(() => {
      refreshing = null
    })
  }
  return refreshing
}

function send(path, { method, body, auth }) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const current = tokens.get()
    if (current?.access) headers.Authorization = `Bearer ${current.access}`
    const organisationRefId = organisation.get()
    if (organisationRefId) headers['X-Organisation'] = organisationRefId
  }
  return fetch(`/api/v1${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

export async function request(path, { method = 'GET', body, auth = true } = {}) {
  let response = await send(path, { method, body, auth })

  if (response.status === 401 && auth) {
    try {
      await refreshAccessToken()
      response = await send(path, { method, body, auth })
    } catch (error) {
      // a network failure says nothing about the session, so it is not treated as signed out
      if (!(error instanceof SessionExpiredError)) throw error
    }
    // still 401: no refresh token, a rejected one, or an account that no longer works
    if (response.status === 401) expireSession()
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, data)
  return data
}
