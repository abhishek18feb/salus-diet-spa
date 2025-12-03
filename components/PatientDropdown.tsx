"use client";
import dynamic from "next/dynamic";

const Select = dynamic(() => import("react-select"), { ssr: false });

export default function PatientDropdown({ patients, value, onChange }: any) {
  return (
    <Select
      instanceId="patient-select"
      options={patients}
      value={value}
      onChange={onChange}
      placeholder="Search patient..."
      isClearable
    />
  );
}
