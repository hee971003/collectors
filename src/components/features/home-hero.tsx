import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

// 홈 히어로. 로그인 상태에 따른 이동 분기(로그인=내 수집 기록)는 M1에서 붙인다.
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="py-16 sm:py-24">
      <Container className="flex flex-col items-start gap-6">
        <h1
          id="hero-title"
          className="text-4xl font-bold tracking-tight break-keep sm:text-6xl"
        >
          모으는 즐거움,
          <br />
          쓰는 돈까지 한눈에.
        </h1>
        <p className="max-w-2xl text-base break-keep text-muted-foreground sm:text-lg">
          기록하고, 정리하고, 같이 이야기해요.
        </p>
        <Button asChild size="lg" className="min-h-11 w-full px-6 text-base sm:w-auto">
          <Link href="/login">
            시작하기
            <ArrowRight />
          </Link>
        </Button>
      </Container>
    </section>
  );
}
