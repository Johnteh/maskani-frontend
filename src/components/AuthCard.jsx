// The white card the sign-in and sign-up forms sit in.
export default function AuthCard({ title, children }) {
  return (
    <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-md md:p-8">
      <h1 className="mb-6 text-center text-3xl font-bold">{title}</h1>
      {children}
    </section>
  )
}
