"use client";
import React, { useEffect, useState } from "react";
import { fetchDoctors } from "../actions/actions";
import DoctorList from "./_components/DoctorList";

const offset = 10;
const initial_limit = 10;
const page = () => {
  const [limit, setLimit] = useState(initial_limit);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = () => {
    setLimit((prev) => prev + offset);
  };
  useEffect(() => {
    setLoading(true);
    const fetch = async () => {
      const response = await fetchDoctors(limit);
      setDoctors(response);
      setLoading(false);
    };
    fetch();
  }, [limit]);
  return (
    <div className="flex w-full flex-col">
      <DoctorList doctors={doctors} />
      <button
        className="flex self-center cursor-pointer p-3 bg-blue-500 rounded-md text-white "
        onClick={handleLoadMore}
      >
        {loading ? "Loading" : "Load more doctors"}
      </button>
    </div>
  );
};

export default page;
