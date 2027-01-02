import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import OrganisationSwitcher from './OrganisationSwitcher.jsx'
import icon from '../assets/maskani-icon.png'
import wordmark from '../assets/maskani-wordmark.png'

export default function Header() {
  const { user, signOut } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3">
        <Link to="/" className="flex items-center gap-3 py-2" aria-label="Maskani home">
          <img src={icon} alt="" className="h-12 w-auto md:h-14" />
          <div className="flex flex-col gap-1">
            <img src={wordmark} alt="Maskani" className="h-6 w-auto self-start md:h-8" />
            <p className="hidden text-sm font-semibold text-action sm:block md:text-base">Better living, happy home</p>
          </div>
        </Link>
        {user ? (
          <div className="flex items-center gap-4">
            <OrganisationSwitcher />
            <button onClick={signOut} className="text-sm font-semibold text-gray-600 hover:text-brand">
              Sign out
            </button>
          </div>
        ) : (
          <Link to="/sign-in" className="text-sm font-semibold text-gray-600 hover:text-brand">
            Sign in
          </Link>
        )}
      </div>
    </header>
  )
}
