import { useAuth } from '../hooks/useAuth.js'
import { useOrganisation } from '../hooks/useOrganisation.js'

export default function Home() {
  const { user } = useAuth()
  const { current } = useOrganisation()
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome, {user.first_name || user.phone}</h1>
      <p className="mt-1 text-gray-600">Working in {current.organisation.name}</p>
    </>
  )
}
