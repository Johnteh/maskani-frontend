import { useAuth } from '../hooks/useAuth.js'

export default function Home() {
  const { user } = useAuth()
  return <h1 className="text-2xl font-bold">Welcome, {user.first_name || user.phone}</h1>
}
