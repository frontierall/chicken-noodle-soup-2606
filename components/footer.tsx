import { Send, MessageCircle, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground px-5 py-12 text-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
        <div>
          <p className="text-xl font-black">현풍닭칼국수</p>
          <p className="mt-1 text-sm text-background/70">강남역삼점 · 30년 전통의 진한 맛</p>
        </div>

        <div className="flex items-center gap-3">
          <SocialLink href="https://instagram.com" label="인스타그램">
            <Send className="h-5 w-5" />
          </SocialLink>
          <SocialLink href="https://blog.naver.com" label="네이버 블로그">
            <MessageCircle className="h-5 w-5" />
          </SocialLink>
          <SocialLink href="tel:02-6954-2118" label="전화 걸기">
            <Phone className="h-5 w-5" />
          </SocialLink>
        </div>

        <p className="text-xs leading-relaxed text-background/60">
          서울 강남구 역삼동 · 02-6954-2118 · 매일 11:00 - 21:00
        </p>
        <a href="/privacy" className="text-xs text-background/70 underline-offset-4 hover:underline">
          개인정보 처리방침
        </a>
        <p className="text-xs text-background/40">© {new Date().getFullYear()} 현풍닭칼국수 강남역삼점. All rights reserved.</p>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
    >
      {children}
    </a>
  )
}
