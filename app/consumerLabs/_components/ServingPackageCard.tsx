"use client";
import Link from "next/link";
import React from "react";

const ServingPackageCard = ({ data }: any) => {
  const {
    packageDisplayName,
    description,
    testsSummary,
    fastingHoursText,
    reportsTatText,
    price,
    priceRange,
    discount,
    isRadiologyIncluded,
    visitType,
  } = data;

  return (
    <div className="flex w-full flex-col gap-4 rounded-lg border p-4 shadow-sm sm:p-5">
      {/* Title */}
      <div>
        <h3 className="text-base font-semibold sm:text-lg">
          {packageDisplayName}
        </h3>

        {description && (
          <p className="mt-1 text-xs text-gray-600 sm:text-sm">{description}</p>
        )}
      </div>

      {/* Details */}
      <ul className="flex flex-col gap-1 text-xs text-gray-700 sm:text-sm">
        {testsSummary?.length > 0 && (
          <li>🧪 Tests: {testsSummary.join(", ")}</li>
        )}
        {fastingHoursText && <li>⏱ Fasting: {fastingHoursText}</li>}
        {reportsTatText && <li>📄 Reports: {reportsTatText}</li>}
        {visitType?.length > 0 && (
          <li>🏥 Visit Type: {visitType.join(", ")}</li>
        )}
        {isRadiologyIncluded && <li>🩻 Radiology Included</li>}
      </ul>

      {/* Price + CTA */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-green-600 sm:text-xl">
            ₹{price}
          </span>

          {discount > 0 && (
            <>
              <span className="text-xs text-gray-500 line-through sm:text-sm">
                ₹{priceRange}
              </span>
              <span className="text-xs font-medium text-green-500 sm:text-sm">
                {discount}% off
              </span>
            </>
          )}
        </div>

        <button className="w-full rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600 sm:w-auto">
          <Link href={``}>Add</Link>
        </button>
      </div>
    </div>
  );
};

export default ServingPackageCard;
