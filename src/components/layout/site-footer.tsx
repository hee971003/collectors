import Link from "next/link";
import { Container, type ContainerSize } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

type SiteFooterProps = {
  size?: ContainerSize;
};

// 푸터. 본문과 같은 Container를 써서 어떤 셸에서도 중심이 맞는다. 모바일은 가운데 정렬이다.
// 약관·방침 링크(F081)와 비공식 고지(F080)를 상시 표시한다.
export function SiteFooter({ size = "lg" }: SiteFooterProps) {
  return (
    <footer className="border-t">
      <Container size={size} className="space-y-6 py-8 text-sm text-muted-foreground">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="space-y-2 text-center sm:text-left">
            <p className="font-medium text-foreground">{siteConfig.name}</p>
            <p className="break-keep">{siteConfig.description}</p>
          </div>

          <nav aria-label="하단 메뉴" className="flex flex-col items-center gap-2 sm:items-start">
            {siteConfig.navItems.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="약관 및 정책"
            className="flex flex-col items-center gap-2 sm:items-start"
          >
            {siteConfig.legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="border-t pt-6 text-center text-xs break-keep sm:text-left">
          {siteConfig.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
