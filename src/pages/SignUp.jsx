import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { fieldErrors } from '../api/client.js'
import AuthCard from '../components/AuthCard.jsx'
import Field from '../components/Field.jsx'
import { useAuth } from '../hooks/useAuth.js'

const EMPTY = { first_name: '', last_name: '', phone: '', email: '', password: '', confirm: '' }

export default function SignUp() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/" replace />

  const onChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function onSubmit(event) {
    event.preventDefault()
    if (form.password !== form.confirm) {
      setErrors({ confirm: 'The passwords do not match.' })
      return
    }
    setErrors({})
    setSubmitting(true)
    try {
      const fields = {
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone.trim(),
        password: form.password,
      }
      if (form.email.trim()) fields.email = form.email.trim() // optional: leave it out rather than send ''
      await signUp(fields)
      navigate('/', { replace: true })
    } catch (error) {
      const found = fieldErrors(error)
      setErrors(found)
      if (!Object.keys(found).length || found.detail) toast.error('Could not create the account. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthCard title="Create an account">
      <form onSubmit={onSubmit}>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field label="First name" name="first_name" autoComplete="given-name" value={form.first_name} onChange={onChange} error={errors.first_name} />
          <Field label="Last name" name="last_name" autoComplete="family-name" value={form.last_name} onChange={onChange} error={errors.last_name} />
        </div>
        <Field label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="0712345678" value={form.phone} onChange={onChange} error={errors.phone} required />
        <Field label="Email (optional)" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} />
        <Field label="Password" name="password" type="password" autoComplete="new-password" minLength={8} value={form.password} onChange={onChange} error={errors.password} required />
        <Field label="Confirm password" name="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={onChange} error={errors.confirm} required />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-action px-7 py-3 text-sm font-medium uppercase text-white shadow-md transition hover:bg-action-dark hover:shadow-lg disabled:opacity-60"
        >
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
        <p className="mt-4 text-center text-sm">
          Already have an account?
          <Link to="/sign-in" className="ml-1 text-brand hover:text-action">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}
