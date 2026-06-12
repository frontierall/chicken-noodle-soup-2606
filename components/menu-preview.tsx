import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const menu = [
  {
    name: "닭칼국수",
    price: "9,000원",
    desc: "진한 닭 육수에 쫄깃한 면, 부드러운 닭살이 듬뿍",
    img: "/images/dak-kalguksu-hero.png",
    tag: "대표 메뉴",
  },
  {
    name: "바지락칼국수",
    price: "9,500원",
    desc: "싱싱한 바지락으로 시원하게 우려낸 깔끔한 국물",
    img: "/images/menu-bajirak.png",
  },
  {
    name: "수제비",
    price: "8,500원",
    desc: "손으로 떼어낸 쫄깃한 수제비와 구수한 멸치 육수",
    img: "/images/menu-sujebi.png",
  },
  {
    name: "볶음밥",
    price: "5,000원",
    desc: "고소하게 볶아낸 김치볶음밥, 칼국수와 환상 조합",
    img: "/images/menu-bokkeumbap.png",
  },
]

export function MenuPreview() {
  return (
    <section id="menu" className="bg-secondary px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">MENU</p>
          <h2 className="text-balance text-3xl font-black text-foreground sm:text-4xl">대표 메뉴</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            매일 신선한 재료로 정성껏 끓여낸 현풍의 한 그릇
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {menu.map((item, i) => (
            <Reveal key={item.name} delay={(i % 2) * 100}>
              <div className="group flex h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="relative aspect-square w-32 shrink-0 sm:w-40">
                  <Image
                    src={item.img || "/placeholder.svg"}
                    alt={`${item.name} 사진`}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <div className="mb-1.5 flex items-center gap-2">
                    <h3 className="text-lg font-bold text-card-foreground">{item.name}</h3>
                    {item.tag && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="mb-3 text-pretty text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  <p className="text-base font-black text-primary">{item.price}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href="#reservation"
            className="inline-flex items-center gap-2 text-base font-bold text-primary transition-colors hover:text-primary/80"
          >
            전체 메뉴 보기
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
