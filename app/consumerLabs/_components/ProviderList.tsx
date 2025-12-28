import ProviderCard from "./ProviderCard";

type Props = {
  providers: any[];
};

const ProviderList = ({ providers }: Props) => {
  if (!providers?.length) {
    return (
      <p className="text-center text-sm text-gray-500">No providers found</p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {providers.map((provider) => (
        <ProviderCard key={provider.providerId} provider={provider} />
      ))}
    </div>
  );
};

export default ProviderList;
