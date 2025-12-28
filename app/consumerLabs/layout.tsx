import React, { Suspense } from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Suspense fallback={<h1>Loading ...</h1>}>{children}</Suspense>
    </div>
  );
};

export default layout;
