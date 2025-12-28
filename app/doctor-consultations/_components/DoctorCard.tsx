"use client";

import { DoctorProp } from "@/app/types/doctor";
import Link from "next/link";

export default function DoctorCard({ doctor }: DoctorProp) {
  const {
    doctorPrefix,
    doctorName,
    doctorSpecialization,
    doctorQualification,
    dcName,
    dcLocation,
    dcCity,
    price,
    doctorLanguage,
    distance,
    DP_DoctorImage,
  } = doctor;

  return (
    <div className="rounded-2xl shadow-xl bg-white p-4  hover:shadow-md transition">
      <div className="flex gap-4">
        {/* Doctor Image */}
        <img
          src={DP_DoctorImage || undefined}
          alt={doctorName}
          className="h-20 w-20 rounded-full object-cover border"
        />

        {/* Doctor Info */}
        <div className="flex flex-col gap-1 flex-1">
          <h3 className="text-lg font-semibold text-gray-900">
            {doctorPrefix}. {doctorName}
          </h3>

          <p className="text-sm text-blue-600 font-medium">
            {doctorSpecialization}
          </p>

          <p className="text-xs text-gray-600">
            {doctorQualification.join(", ")}
          </p>

          <p className="text-xs text-gray-500 mt-1">
            {dcName}, {dcLocation}, {dcCity}
          </p>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900">
              ₹{price}
            </span>

            <span className="text-xs text-gray-500">
              {distance.toFixed(1)} km away
            </span>
          </div>

          <p className="text-xs text-gray-500 mt-1">
            Languages: {doctorLanguage.join(", ")}
          </p>
          <Link
            href={`/doctor-consultations/${dcCity}/${doctorSpecialization}/${doctorName}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
