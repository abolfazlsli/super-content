import Hero from "./Hero";
import MobileSearch from "../ui/MobileSearch";

interface HomeContentProps {
  beforeResults: React.ReactNode;
}

export default function HomeContent({ beforeResults }: HomeContentProps) {
  return (
    <>
      <Hero />
      {beforeResults}
      <MobileSearch />
    </>
  );
}
