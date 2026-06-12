import { Soup, Utensils, Briefcase } from "lucide-react"
import { Reveal } from "@/components/reveal"

const features = [
  {
    icon: Soup,
    title: "진한 닭 육수",
    desc: "매일 아침 신선한 닭으로 우려낸 깊고 진한 국물. 인공 조미료 없이 끓여낸 정직한 맛입니다.",
  },
  {
    icon: Utensils,
    title: "쫄깃한 면발",
    desc: "매일 직접 반죽해 뽑아내는 쫄깃한 칼국수 면. 끝까지 퍼지지 않는 식감이 살아 있습니다.",
  },
  {
    icon: Briefcase,
    title: "직장인 점심 성지",
    desc: "빠르고 든든한 한 끼. 혼밥하기 좋은 바 좌석을 완비해 바쁜 직장인에게 딱입니다.",
  },
]

export function WhyUs() {
  return (
    <section className="bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">WHY 현풍</p>
          <h2 className="text-balance text-3xl font-black text-foreground sm:text-4xl">
            왜 현풍닭칼국수일까요?
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary">
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-card-foreground">{f.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
