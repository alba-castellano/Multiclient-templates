import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { clientSlugs, getClientConfig } from "@/config/clients";

export function generateStaticParams() {
  return clientSlugs.map((client) => ({ client }));
}

export default async function ClientPage({ params }) {
  const { client } = await params;
  const config = getClientConfig(client);

  if (!config) {
    notFound();
  }

  return <LandingPage config={config} />;
}
