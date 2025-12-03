import Link from 'next/link'


export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign In to SalusDiet</h1>
        <form className="flex flex-col gap-4">
          <input className="border p-2 rounded" placeholder="Email" type="email" />
          <input className="border p-2 rounded" placeholder="Password" type="password" />
          <button className="bg-blue-600 text-white py-2 rounded">Sign In</button>
        </form>
        <p className="mt-4 text-sm text-center">
          Don’t have an account?{' '}
          <Link className="text-blue-600" href="/signup">Sign Up</Link>
        </p>
      </div>
    </main>
  )
}