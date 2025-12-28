"use client";

import { useEffect, useState } from "react";

const Page = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return <div className="w-50 border h-50 border-gray-600">Users page</div>;
};

export default Page;
