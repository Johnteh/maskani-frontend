import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ApiError, fieldErrors } from '../api/client.js'
import AuthCard from '../components/AuthCard.jsx'
import Field from '../components/Field.jsx'
import { useOrganisation } from '../hooks/useOrganisation.js'

// 'owner' -> 'Owner', 'agent_admin' -> 'Agent admin'
const roleLabel = (role) => role.charAt(0).toUpperCase() + role.slice(1).replaceAll('_', ' ')

// Where a user picks the organisation to work in, or creates one. Reached automatically after
// sign-in when there is nothing to pick for them, and from the "+ New organisation" switcher entry.
export default function ChooseOrganisation() {
  const { memberships, select, create } = useOrganisation()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const done = () => navigate(location.state?.from || '/', { replace: true })

  function choose(refId) {
    select(refId)
    done()
  }

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setErrors({})
    try {
      await create(name)
      done()
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) setErrors(fieldErrors(error))
      else toast.error('We could not create your organisation. Check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const hasOrganisations = memberships.length > 0

  return (
    <AuthCard
      title={hasOrganisations ? 'Choose an organisation' : 'Set up your workspace'}
      subtitle={
        hasOrganisations
          ? 'Pick the one you want to work in.'
          : 'This is where your properties, units and tenants will live. You can add more organisations later.'
      }
    >
      {hasOrganisations && (
        <>
          <ul className="mb-6 space-y-2">
            {memberships.map((m) => (
              <li key={m.ref_id}>
                <button
                  onClick={() => choose(m.organisation.ref_id)}
                  className="flex w-full items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 text-left transition hover:border-action hover:bg-page"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                    {m.organisation.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{m.organisation.name}</span>
                  {m.roles.map((role) => (
                    <span key={role} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                      {roleLabel(role)}
                    </span>
                  ))}
                </button>
              </li>
            ))}
          </ul>
          <div className="mb-4 flex items-center gap-3 text-sm text-gray-500">
            <span className="h-px flex-1 bg-gray-200" />
            or create a new one
            <span className="h-px flex-1 bg-gray-200" />
          </div>
        </>
      )}
      <form onSubmit={onSubmit}>
        <Field
          label="Organisation name"
          name="name"
          placeholder="e.g. John Doe Properties"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          maxLength={150}
          autoFocus={!hasOrganisations}
          required
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-action px-7 py-3 text-sm font-medium uppercase text-white shadow-md transition hover:bg-action-dark hover:shadow-lg disabled:opacity-60"
        >
          {submitting ? 'Creating...' : hasOrganisations ? 'Create organisation' : 'Get started'}
        </button>
      </form>
    </AuthCard>
  )
}
