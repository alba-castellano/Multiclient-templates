import { LandingPage } from "@/components/LandingPage";
import { defaultConfig } from "@/config/clients";

export default function Home() {
  return <LandingPage config={defaultConfig} />;
}
