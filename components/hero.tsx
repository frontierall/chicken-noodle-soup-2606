import Image from "next/image"
import { Phone, CalendarCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/dak-kalguksu-hero.png"
          alt="김이 피어오르는 진한 닭칼국수 한 그릇"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/55 to-foreground/30" />
      </div>

      <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col items-center justify-end px-5 pb-14 pt-28 text-center sm:justify-center sm:pb-24">
        <span className="mb-5 inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-lg">
          강남역삼점 GRAND OPEN
        </span>
        <h1 className="text-balance font-sans text-4xl font-black leading-tight text-background sm:text-6xl">
          현풍닭칼국수
          <span className="mt-1 block text-2xl font-bold text-background/90 sm:text-3xl">강남역삼점</span>
        </h1>
        <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-background/85 sm:text-lg">
          30년 전통의 진한 닭 육수와 쫄깃한 면발
        </p>

        <div className="mt-9 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#reservation"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground shadow-xl transition-transform active:scale-[0.98] sm:h-13"
          >
            <CalendarCheck className="h-5 w-5" />
            예약하기
          </a>
          <a
            href="tel:02-6954-2118"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-background/40 bg-background/10 px-8 text-base font-bold text-background backdrop-blur transition-colors active:bg-background/20 sm:h-13"
          >
            <Phone className="h-5 w-5" />
            전화 문의 02-6954-2118
          </a>
        </div>
      </div>
    </section>
  )
}
