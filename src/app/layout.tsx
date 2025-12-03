// app/layout.tsx
import './globals.css'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import Image from 'next/image'


const inter = Inter({ subsets: ['latin'] })


export const metadata = {
  title: 'SalusDiet',
  description: 'Doctor-Patient Food Recommendation Platform',
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <header className="flex items-center justify-between p-4 bg-blue-600 text-white">
          <div className="flex items-center gap-2">
            {/* <Image src="/logo.png" alt="SalusDiet Logo" width={100} height={50} /> */}
            <h1 className="text-xl font-bold">SalusDiet</h1>
          </div>
          <nav className="flex gap-4">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/settings">Settings</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}