import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      Products page;
      <Link href="/products/1">product 1</Link>
      <Link href="/products/2">product 2</Link>
      <Link href="/products/100">product 100</Link>
    </div>
  );
};

export default page;
