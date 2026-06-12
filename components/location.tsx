import { MapPin, Clock, Phone, Navigation } from "lucide-react"
import { Reveal } from "@/components/reveal"

const ADDRESS = "서울 강남구 역삼동 테헤란로 일대 (강남역 인근)"
const MAP_QUERY = encodeURIComponent("현풍닭칼국수 강남역삼점")

export function Location() {
  return (
    <section id="location" className="bg-secondary px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">LOCATION</p>
          <h2 className="text-balance text-3xl font-black text-foreground sm:text-4xl">오시는 길</h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-border shadow-sm sm:h-full sm:min-h-80">
              <iframe
                title="현풍닭칼국수 강남역삼점 지도"
                src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-7 shadow-sm">
              <InfoItem icon={MapPin} title="주소">
                {ADDRESS}
              </InfoItem>
              <InfoItem icon={Clock} title="영업시간">
                <span className="block">매일 11:00 - 21:00</span>
                <span className="block text-sm text-muted-foreground">브레이크타임 없음 · 라스트오더 20:30</span>
              </InfoItem>
              <InfoItem icon={Phone} title="전화">
                <a href="tel:02-6954-2118" className="font-bold text-primary hover:underline">
                  02-6954-2118
                </a>
              </InfoItem>

              <a
                href={`https://map.kakao.com/?q=${MAP_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-lg transition-transform active:scale-[0.98]"
              >
                <Navigation className="h-5 w-5" />
                길찾기
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function InfoItem({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3">
      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="mb-0.5 text-sm font-bold text-card-foreground">{title}</p>
        <div className="text-pretty leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}
