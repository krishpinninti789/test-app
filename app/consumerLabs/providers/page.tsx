import { getProviders } from "@/app/actions/actions";
import React from "react";
import ProviderList from "../_components/ProviderList";

const page = async () => {
  const providers = await getProviders();
  return (
    <div className="flex flex-col p-3 m-3">
      <h1>This is providers page</h1>
      <ProviderList providers={providers} />
    </div>
  );
};

export default page;
