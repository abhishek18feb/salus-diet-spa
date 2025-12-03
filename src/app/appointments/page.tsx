// app/appointments/page.tsx
"use client";

import { useState } from "react";
import PatientDropdown from "../../../components/PatientDropdown";
import { FaEye } from "react-icons/fa";

const mockPatients = [
  { value: "1", label: "John Doe" },
  { value: "2", label: "Alice Smith" },
  { value: "3", label: "Bob Johnson" },
];

const mockAppointments = [
  {
    doctor: "Dr. Sharma",
    createdAt: "2025-09-10",
    diseases: ["Diabetes", "Fever"],
    foods: ["Leafy greens", "Chicken soup"],
  },
  {
    doctor: "Dr. Mehta",
    createdAt: "2025-08-25",
    diseases: ["Hypertension"],
    foods: ["Ginger tea"],
  },
];

const mockFoodResponse = {
  Recommended_Food: [
    { Food: "Leafy greens (spinach, kale)", Best_For: "fever", Veg: true, Non_Veg: false },
    { Food: "Ginger tea", Best_For: "fever", Veg: true, Non_Veg: false },
    { Food: "Chicken soup", Best_For: "fever", Veg: false, Non_Veg: true },
  ],
  Avoided_Food: [
    { Food: "Spicy foods", Bad_For: "fever", Veg: true, Non_Veg: false },
    { Food: "Caffeine", Bad_For: "fever", Veg: true, Non_Veg: false },
    { Food: "High-fat dairy products", Bad_For: "fever", Veg: false, Non_Veg: true },
  ],
};

export default function ManageAppointmentsPage() {
  const [patient, setPatient] = useState<any>(null);
  const [appointments, setAppointments] = useState(mockAppointments);
  const [diseases, setDiseases] = useState("");
  const [foodData, setFoodData] = useState<any | null>(null);
  const [selectedFoods, setSelectedFoods] = useState<{ recommended: string[]; avoided: string[] }>({
    recommended: [],
    avoided: [],
  });
  const [showModal, setShowModal] = useState<any | null>(null);

  const handleDiseaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app → call API with `diseases`
    setFoodData(mockFoodResponse);
  };

  const handleFoodSelection = (type: "recommended" | "avoided", food: string) => {
    setSelectedFoods((prev) => {
      const current = prev[type];
      return {
        ...prev,
        [type]: current.includes(food)
          ? current.filter((f) => f !== food)
          : [...current, food],
      };
    });
  };

  const handleCreateRecord = () => {
    if (!patient) return alert("Please select a patient first.");
    alert(
      `New record created for ${patient.label}\n\nRecommended: ${selectedFoods.recommended.join(
        ", "
      )}\nAvoided: ${selectedFoods.avoided.join(", ")}`
    );
    setFoodData(null);
    setSelectedFoods({ recommended: [], avoided: [] });
    setDiseases("");
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Manage Appointments</h1>

      {/* Searchable Patient Dropdown */}
      <div>
        <label className="block text-sm font-medium mb-2">Select Patient</label>
        <PatientDropdown patients={mockPatients} value={patient} onChange={setPatient} />
      </div>

      {/* Previous Appointments */}
      {patient && (
        <div className="border rounded p-4 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">Previous Appointments</h2>
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Doctor</th>
                <th className="p-2 border">Created At</th>
                <th className="p-2 border">Disease</th>
                <th className="p-2 border">Food</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt, i) => (
                <tr key={i} className="text-center">
                  <td className="p-2 border">{appt.doctor}</td>
                  <td className="p-2 border">{appt.createdAt}</td>
                  <td className="p-2 border">
                    <span title={appt.diseases.join(", ")}>{appt.diseases[0]}</span>
                  </td>
                  <td className="p-2 border">
                    <span title={appt.foods.join(", ")}>{appt.foods[0]}</span>
                  </td>
                  <td className="p-2 border">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => setShowModal(appt)}
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Disease Form */}
      <form onSubmit={handleDiseaseSubmit} className="space-y-4 border p-4 rounded shadow-sm">
        <label className="block font-medium">Enter Diseases (comma separated)</label>
        <input
          type="text"
          className="border p-2 w-full"
          value={diseases}
          onChange={(e) => setDiseases(e.target.value)}
          placeholder="e.g. fever, diabetes"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Get Recommended Food
        </button>
      </form>

      {/* Food Selection */}
      {foodData && (
        <div className="space-y-6 border p-4 rounded shadow">
          <div>
            <h3 className="font-semibold mb-2">Recommended Foods</h3>
            {foodData.Recommended_Food.map((item: any, i: number) => (
              <label key={i} className="block">
                <input
                  type="checkbox"
                  checked={selectedFoods.recommended.includes(item.Food)}
                  onChange={() => handleFoodSelection("recommended", item.Food)}
                  className="mr-2"
                />
                {item.Food} <span className="text-gray-500 text-sm">(Best For: {item.Best_For})</span>
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-semibold mb-2">Avoided Foods</h3>
            {foodData.Avoided_Food.map((item: any, i: number) => (
              <label key={i} className="block">
                <input
                  type="checkbox"
                  checked={selectedFoods.avoided.includes(item.Food)}
                  onChange={() => handleFoodSelection("avoided", item.Food)}
                  className="mr-2"
                />
                {item.Food} <span className="text-gray-500 text-sm">(Bad For: {item.Bad_For})</span>
              </label>
            ))}
          </div>

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={handleCreateRecord}
          >
            Save Record
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Appointment Details</h2>
            <p>
              <strong>Doctor:</strong> {showModal.doctor}
            </p>
            <p>
              <strong>Date:</strong> {showModal.createdAt}
            </p>
            <p>
              <strong>Diseases:</strong> {showModal.diseases.join(", ")}
            </p>
            <p>
              <strong>Recommended Foods:</strong> {showModal.foods.join(", ")}
            </p>
            <button
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
              onClick={() => setShowModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
