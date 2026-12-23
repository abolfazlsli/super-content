import HomeContent from "../../src/components/home-page/HomeContent";
import QuickLinks from "../../src/components/quick-links/QuickLinks";
import EducationLevelSelector from "../../src/components/home-page/EducationLevelSelector";
import dynamic from "next/dynamic";

const GradeLevels = dynamic(
  () => import("../../src/components/grade-levels/GradeLevels"),
  { ssr: true },
);
const TrendingContents = dynamic(
  () => import("../../src/components/home-page/TrendigContents"),
  { ssr: true },
);
const PopularContents = dynamic(
  () => import("../../src/components/home-page/PopularContents"),
  { ssr: true },
);
const TrendingCourses = dynamic(
  () => import("../../src/components/home-page/TrendigCourses"),
  { ssr: true },
);
const StatisticsSection = dynamic(
  () => import("../../src/components/home-page/StatisticsSection"),
  { ssr: true },
);

export default function HomePage() {
  return (
    <main className="app">

      <HomeContent
        beforeResults={
          <>
            <QuickLinks />
            <EducationLevelSelector />
            <GradeLevels />
            <TrendingContents />
            <PopularContents />
            <TrendingCourses />
            <StatisticsSection />
          </>
        }
      />
    </main>
  );
}
