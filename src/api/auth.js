import { request } from './client.js'

// The backend accepts 0712345678 or +254712345678 and normalises it.
export const login = (phone, password) =>
  request('/auth/token/', { method: 'POST', body: { phone, password }, auth: false })

export const register = (fields) => request('/auth/register/', { method: 'POST', body: fields, auth: false })

export const getMe = () => request('/auth/me/')

export const getMemberships = () => request('/auth/me/memberships/')
