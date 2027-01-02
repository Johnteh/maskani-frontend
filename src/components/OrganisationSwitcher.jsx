import { useNavigate } from 'react-router-dom'
import { useOrganisation } from '../hooks/useOrganisation.js'

const NEW = '__new__'

// Lets the user move between their organisations, or go to the page where they can add another.
export default function OrganisationSwitcher() {
  const { memberships, current, select } = useOrganisation()
  const navigate = useNavigate()
  if (!current) return null

  function onChange(event) {
    if (event.target.value === NEW) navigate('/organisation')
    else select(event.target.value)
  }

  return (
    <select
      value={current.organisation.ref_id}
      onChange={onChange}
      aria-label="Organisation"
      className="max-w-40 rounded border-gray-300 py-1 text-sm font-semibold text-gray-700 sm:max-w-64"
    >
      {memberships.map((m) => (
        <option key={m.ref_id} value={m.organisation.ref_id}>
          {m.organisation.name}
        </option>
      ))}
      <option value={NEW}>+ New organisation</option>
    </select>
  )
}
