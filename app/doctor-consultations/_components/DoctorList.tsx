"use client";

import { DoctorProps } from "@/app/types/doctor";
import DoctorCard from "./DoctorCard";

export default function DoctorList({ doctors }: DoctorProps) {
  if (!doctors || doctors.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">No doctors available</p>
    );
  }

  return (
    <div className="p-3 m-3">
      <h1>List of doctors</h1>
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 p-3 m-3">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor._id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
