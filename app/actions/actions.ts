"use server";

import { ACCESS_TOKEN } from "../constants";

export const fetchDoctors = async (limit: number) => {
  const requestBody = {
    location: { lat: 12.935535, lon: 77.601536 },
    searchTerm: "",
    filter: { distance: 50 },
    rangeFilter: {},
    sort: [],
    from: 0,
    size: limit,
    selectedSearchTitle: null,
    fetchFavourites: true,
  };

  try {
    const response = await fetch(
      "https://mb-consultscore-prod.medibuddy.in/offlineConsults/v1/search",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
          accesstoken: ACCESS_TOKEN,
        },
        body: JSON.stringify(requestBody),
      }
    );

    const data = await response.json();
    return data.doctors || [];
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
};

export const getProviders = async () => {
  "use cache";
  try {
    const response = await fetch(
      "https://www.medibuddy.in/WAPI/Labs/v1/FetchCenterVisitProvidersByPincode/560029",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json;charset=UTF-8",
          accesstoken: "eb7c16e990394cbe886fc2eebd32456c",
          city: "Bengaluru",
        },
      }
    );
    const data = await response.json();
    return data.providerList;
  } catch (err) {
    console.error(err);
  }
};

export const getProviderDetails = async (providerId: Number) => {
  try {
    const response = await fetch(
      "https://www.medibuddy.in/WAPI/Labs/v1/FetchPackagesByProvider",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // accesstoken: "eb7c16e990394cbe886fc2eebd32456c",
          city: "Bengaluru",
          Pincode: String(560029),
        },
        body: JSON.stringify({
          fetchRetailPackages: true,
          providerId: providerId,
        }),
      }
    );
    const data = await response.json();
    return data;
  } catch (err) {
    console.error(err);
  }
};
