import { request } from './client.js'

// Creates an organisation with the signed-in user as its owner. Returns the new membership,
// in the same shape as one entry of getMemberships().
export const createOrganisation = (name) => request('/organisations/', { method: 'POST', body: { name } })
