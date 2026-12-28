import { useState } from 'react'
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai'

// A labelled input with its error message. type="password" gets a show/hide toggle.
export default function Field({ label, name, type = 'text', error, ...props }) {
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="mb-4">
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && shown ? 'text' : type}
          aria-invalid={Boolean(error)}
          className={`w-full rounded border bg-white px-4 py-2 text-lg text-gray-700 ${
            error ? 'border-brand' : 'border-gray-300'
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((value) => !value)}
            aria-label={shown ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-gray-600"
          >
            {shown ? <AiFillEyeInvisible /> : <AiFillEye />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-brand">{error}</p>}
    </div>
  )
}
