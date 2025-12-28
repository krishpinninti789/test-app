"use client";
import React from "react";
import { useParams } from "next/navigation";

const page = () => {
  const { dcity, dspecality, dname } = useParams();
  return (
    <div>
      Doctor personal page {dcity} - {dspecality} - {dname}
    </div>
  );
};

export default page;
