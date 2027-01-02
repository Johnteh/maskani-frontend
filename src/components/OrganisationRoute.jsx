import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useOrganisation } from '../hooks/useOrganisation.js'
import Spinner from './Spinner.jsx'

// Wraps the pages that need an organisation chosen. Goes inside PrivateRoute.
export default function OrganisationRoute() {
  const { current, loading, failed, reload } = useOrganisation()
  const location = useLocation()

  if (loading) return <Spinner />
  if (failed) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-center shadow-md">
        <p className="mb-4">Could not load your organisations. Check your connection and try again.</p>
        <button onClick={reload} className="rounded bg-action px-5 py-2 text-sm font-medium uppercase text-white hover:bg-action-dark">
          Try again
        </button>
      </div>
    )
  }
  if (!current) return <Navigate to="/organisation" replace state={{ from: location.pathname }} />
  // the key remounts the page when the organisation changes, so nothing from the last one stays on screen
  return <Outlet key={current.organisation.ref_id} />
}
