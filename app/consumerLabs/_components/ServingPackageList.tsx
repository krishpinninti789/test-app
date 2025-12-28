"use client";

import React, { useState } from "react";
import ServingPackageCard from "./ServingPackageCard";

const OFF_SET = 10;

const ServingPackageList = ({ servingPackages = [] }: any) => {
  const [limit, setLimit] = useState(OFF_SET);

  if (!servingPackages.length) {
    return (
      <div className="flex w-full items-center justify-center py-10 text-sm text-gray-500">
        No packages available
      </div>
    );
  }

  const handleLoadMore = () => {
    setLimit((prev) => prev + OFF_SET);
  };

  const visiblePackages = servingPackages.slice(0, limit);

  return (
    <>
      {/* Responsive Grid */}
      <div className="mx-auto w-full max-w-7xl px-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visiblePackages.map((pkg: any) => (
            <ServingPackageCard
              key={pkg.packageId || pkg.packageCode}
              data={pkg}
            />
          ))}
        </div>
      </div>

      {/* Load More */}
      {limit < servingPackages.length && (
        <div className="my-6 flex justify-center">
          <button
            onClick={handleLoadMore}
            className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ServingPackageList;
