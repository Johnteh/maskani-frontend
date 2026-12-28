import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ApiError } from '../api/client.js'
import AuthCard from '../components/AuthCard.jsx'
import Field from '../components/Field.jsx'
import { useAuth } from '../hooks/useAuth.js'

export default function SignIn() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ phone: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/" replace />

  const onChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await signIn(form.phone.trim(), form.password)
      navigate(location.state?.from || '/', { replace: true })
    } catch (error) {
      toast.error(
        error instanceof ApiError && error.status === 401
          ? 'Wrong phone number or password.'
          : 'Could not sign in. Check your connection and try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthCard title="Sign in">
      <form onSubmit={onSubmit}>
        <Field label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="0712345678" value={form.phone} onChange={onChange} required />
        <Field label="Password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={onChange} required />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-action px-7 py-3 text-sm font-medium uppercase text-white shadow-md transition hover:bg-action-dark hover:shadow-lg disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
        <p className="mt-4 text-center text-sm">
          Don&apos;t have an account?
          <Link to="/sign-up" className="ml-1 text-brand hover:text-action">
            Register
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}
