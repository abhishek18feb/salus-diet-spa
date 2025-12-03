import Link from 'next/link'


export default function Dashboard() {
    return (
        <main className="p-6">
            <h1 className="text-3xl font-bold mb-4">Welcome to SalusDiet Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link href="/appointments" className="p-6 bg-white shadow rounded-xl hover:shadow-lg">
                    Manage Appointments
                </Link>
                <Link href="/recommendations" className="p-6 bg-white shadow rounded-xl hover:shadow-lg">
                    My Recommendations
                </Link>
                <Link href="/doctor/upload" className="p-6 bg-white shadow rounded-xl hover:shadow-lg">
                    Upload PDFs (Doctors Only)
                </Link>
                <Link href="/settings" className="p-6 bg-white shadow rounded-xl hover:shadow-lg">
                    Settings
                </Link>
            </div>
        </main>
    )
}