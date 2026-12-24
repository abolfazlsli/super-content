import Hero from "./Hero";

interface HomeContentProps {
  beforeResults: React.ReactNode;
}

export default function HomeContent({ beforeResults }: HomeContentProps) {
  return (
    <>
      <Hero />
      {beforeResults}
    </>
  );
}
