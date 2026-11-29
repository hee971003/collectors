import { HomeCategories } from "@/components/features/home-categories";
import { HomeFeatureSummary } from "@/components/features/home-feature-summary";
import { HomeHero } from "@/components/features/home-hero";
import { HomeNoticePreview } from "@/components/features/home-notice-preview";
import { HomeShowcasePreview } from "@/components/features/home-showcase-preview";
import { PublicShell } from "@/components/layout/public-shell";

// 공개 홈(F083). 다크 고정 테마에서 검정 배경으로 보여 주며, 비공식 고지는 공통 푸터가 맡는다.
// 섹션 순서: 히어로 → 카테고리 → 핵심 기능 → 최신 공지·인기 자랑.
export default function HomePage() {
  return (
    <PublicShell>
      <div className="flex flex-1 flex-col bg-hero">
        <HomeHero />
        <HomeCategories />
        <HomeFeatureSummary />
        <HomeNoticePreview />
        <HomeShowcasePreview />
      </div>
    </PublicShell>
  );
}
