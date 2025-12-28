"use client";

import { slugify } from "@/app/utils/urlUtils";
import Link from "next/link";

type Provider = {
  providerId: number;
  providerName: string;
  city: string;
  location: string;
  locationInfo: {
    providerLocationLatitude: string;
    providerLocationLongitude: string;
  };
  isAhcPackageAvailable: boolean;
  providerProperties: {
    isRecommended: boolean;
    isTrusted: boolean;
    isNABHCertified: boolean;
    isNABLCertified: boolean;
    isISOCertified: boolean;
  };
};

type Props = {
  provider: Provider;
};

const ProviderCard = ({ provider }: Props) => {
  const {
    providerName,
    providerId,
    city,
    location,
    isAhcPackageAvailable,
    providerProperties,
  } = provider;

  const pName = slugify(providerName);
  const plocation = slugify(location);

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition">
      <div className="flex flex-col gap-2">
        <h2 className="text-base font-semibold text-gray-900">
          {providerName}
        </h2>

        <p className="text-sm text-gray-600">
          {location}, {city}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mt-2">
          {providerProperties.isRecommended && (
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
              Recommended
            </span>
          )}

          {providerProperties.isTrusted && (
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700">
              Trusted
            </span>
          )}

          {providerProperties.isNABHCertified && (
            <span className="rounded-full bg-purple-100 px-2 py-1 text-xs text-purple-700">
              NABH
            </span>
          )}

          {providerProperties.isISOCertified && (
            <span className="rounded-full bg-orange-100 px-2 py-1 text-xs text-orange-700">
              ISO
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            AHC Package:{" "}
            <span
              className={
                isAhcPackageAvailable ? "text-green-600" : "text-red-600"
              }
            >
              {isAhcPackageAvailable ? "Available" : "Not Available"}
            </span>
          </span>
          <Link
            href={`/consumerLabs/providers/${plocation}/${pName}/${providerId}`}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700"
          >
            View Tests & packages
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;
