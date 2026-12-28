import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import Spinner from './Spinner.jsx'

// Wraps the routes that need a signed-in user. Others are sent to sign-in and come back afterwards.
export default function PrivateRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Spinner />
  if (!user) return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />
  return <Outlet />
}
