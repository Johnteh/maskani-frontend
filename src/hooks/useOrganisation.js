import { useContext } from 'react'
import { OrganisationContext } from '../context/organisationContext.js'

export function useOrganisation() {
  const value = useContext(OrganisationContext)
  if (!value) throw new Error('useOrganisation must be used inside <OrganisationProvider>')
  return value
}
