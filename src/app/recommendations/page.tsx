'use client'

import { useState, useMemo } from 'react'
import dynamic from 'next/dynamic'

// react-select should be imported dynamically in Next.js (to avoid SSR mismatch)
const Select = dynamic(() => import('react-select'), { ssr: false })

type FoodRecord = {
  doctor: string
  disease: string
  recommended: string[]
  avoided: string[]
  createdAt: string // ISO date string
}

const mockData: FoodRecord[] = [
  {
    doctor: 'Dr. Williams',
    disease: 'Fever',
    recommended: ['Leafy greens', 'Ginger tea', 'Chicken soup'],
    avoided: ['Spicy foods', 'Caffeine', 'High-fat dairy products'],
    createdAt: '2025-09-12',
  },
  {
    doctor: 'Dr. Taylor',
    disease: 'Diabetes',
    recommended: ['Brown rice', 'Spinach'],
    avoided: ['Sugary drinks', 'White bread'],
    createdAt: '2025-09-10',
  },
  {
    doctor: 'Dr. Lee',
    disease: 'Asthma',
    recommended: ['Carrots', 'Broccoli'],
    avoided: ['Fried foods', 'Processed meats'],
    createdAt: '2025-09-05',
  },
  {
    doctor: 'Dr. Williams',
    disease: 'Cold',
    recommended: ['Honey water', 'Lemon tea'],
    avoided: ['Ice cream'],
    createdAt: '2025-09-01',
  },
]

export default function Home() {
  const [page, setPage] = useState(1)
  const [viewData, setViewData] = useState<FoodRecord | null>(null)
  const [doctorFilter, setDoctorFilter] = useState<string | null>(null)

  const perPage = 2

  // Collect unique doctors
  const doctorOptions = useMemo(
    () =>
      Array.from(new Set(mockData.map((d) => d.doctor))).map((doc) => ({
        value: doc,
        label: doc,
      })),
    []
  )

  // Sort by date desc + filter by doctor
  const filteredData = [...mockData]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .filter((item) =>
      doctorFilter ? item.doctor === doctorFilter : true
    )

  const totalPages = Math.ceil(filteredData.length / perPage)
  const displayed = filteredData.slice((page - 1) * perPage, page * perPage)

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Food Recommendations</h1>

      {/* Doctor Filter */}
      <div className="mb-4 max-w-sm">
        <Select
          instanceId="doctor-select"
          options={doctorOptions}
          isClearable
          placeholder="Filter by Doctor..."
          onChange={(selected) =>
            setDoctorFilter(selected ? selected.value : null)
          }
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Doctor</th>
              <th className="border p-2 text-left">Disease</th>
              <th className="border p-2 text-left">Recommended Food</th>
              <th className="border p-2 text-left">Avoided Food</th>
              <th className="border p-2 text-left">Created At</th>
              <th className="border p-2 text-center">View</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((item, idx) => (
              <tr key={idx}>
                <td className="border p-2">{item.doctor}</td>
                <td className="border p-2">{item.disease}</td>
                <td className="border p-2" title={item.recommended.join(', ')}>
                  {item.recommended[0]}
                  {item.recommended.length > 1 && '…'}
                </td>
                <td className="border p-2" title={item.avoided.join(', ')}>
                  {item.avoided[0]}
                  {item.avoided.length > 1 && '…'}
                </td>
                <td className="border p-2">{item.createdAt}</td>
                <td className="border p-2 text-center">
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => setViewData(item)}
                  >
                    🔍
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>

      {/* View Modal */}
      {viewData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">
            <h3 className="text-xl font-bold mb-4">Recommendation Details</h3>
            <p className="mb-2"><strong>Doctor:</strong> {viewData.doctor}</p>
            <p className="mb-2"><strong>Disease:</strong> {viewData.disease}</p>
            <p className="mb-2"><strong>Date:</strong> {viewData.createdAt}</p>
            <p className="mb-2"><strong>Recommended Foods:</strong></p>
            <ul className="list-disc ml-6 mb-4">
              {viewData.recommended.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <p className="mb-2"><strong>Avoided Foods:</strong></p>
            <ul className="list-disc ml-6 mb-4">
              {viewData.avoided.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <button
              className="bg-blue-600 text-white py-2 px-4 rounded"
              onClick={() => setViewData(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
