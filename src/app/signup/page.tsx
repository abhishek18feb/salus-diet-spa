import Link from 'next/link'


export default function Signup() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-md w-96">
                <h1 className="text-2xl font-bold mb-6 text-center">Sign Up for SalusDiet</h1>
                <form className="flex flex-col gap-4">
                    <input className="border p-2 rounded" placeholder="First Name" />
                    <input className="border p-2 rounded" placeholder="Last Name" />
                    <input className="border p-2 rounded" placeholder="Mobile No" />
                    <input className="border p-2 rounded" placeholder="Email" type="email" />
                    <input className="border p-2 rounded" placeholder="Address" />
                    <select className="border p-2 rounded">
                        <option value="doctor">Doctor</option>
                        <option value="patient">Patient</option>
                    </select>
                    <input className="border p-2 rounded" placeholder="Password" type="password" />
                    <input className="border p-2 rounded" placeholder="Confirm Password" type="password" />
                    <button className="bg-green-600 text-white py-2 rounded">Sign Up</button>
                </form>
                <p className="mt-4 text-sm text-center">
                    Already have an account?{' '}
                    <Link className="text-blue-600" href="/">Sign In</Link>
                </p>
            </div>
        </main>
    )
}