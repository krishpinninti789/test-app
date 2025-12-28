import { getProviderDetails } from "@/app/actions/actions";
import { notFound } from "next/navigation";
import ServingPackageList from "../../_components/ServingPackageList";
import dynamic from "next/dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [providerName, location, providerId] = slug;
  return {
    title: `${providerName} Lab Tests in ${location}`,
    description: `Book lab tests and health packages at ${providerName} in ${location}.`,
    alternates: {
      canonical: `http://localhost:3000/consumerLabs/providers/${providerName}/${location}/${providerId}`,
    },
  };
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const providerId = slug.at(-1); // always last
  const pcity = slug.length > 1 ? slug[0] : undefined;
  const plocality = slug.length > 2 ? slug[1] : undefined;

  const pId = Number(providerId);

  if (!/^\d{5,6}$/.test(providerId ?? "")) {
    notFound();
  }
  const res = await getProviderDetails(pId);
  const servingPackages = res.servingPackages;

  return (
    <>
      <h1 className="font-medium text-2xl m-3 p-3">Book Lab tests </h1>
      <ServingPackageList servingPackages={servingPackages} />
    </>
  );
};

export default page;
