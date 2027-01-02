// The white card the sign-in, sign-up and organisation forms sit in.
export default function AuthCard({ title, subtitle, children }) {
  return (
    <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-md md:p-8">
      <h1 className={`text-center text-3xl font-bold ${subtitle ? 'mb-2' : 'mb-6'}`}>{title}</h1>
      {subtitle && <p className="mb-6 text-center text-gray-600">{subtitle}</p>}
      {children}
    </section>
  )
}
