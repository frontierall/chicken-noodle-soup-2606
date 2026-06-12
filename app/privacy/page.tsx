import Link from "next/link"

export const metadata = {
  title: "개인정보 처리방침 | 현풍닭칼국수 강남역삼점",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-14 text-foreground sm:py-20">
      <article className="mx-auto max-w-3xl">
        <Link href="/#reservation" className="text-sm font-bold text-primary hover:underline">
          예약 화면으로 돌아가기
        </Link>

        <h1 className="mt-8 text-3xl font-black sm:text-4xl">개인정보 처리방침</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          현풍닭칼국수 강남역삼점은 예약 처리에 필요한 최소한의 개인정보를 수집하고, 아래 목적과 범위에서
          처리합니다.
        </p>

        <div className="mt-10 space-y-9">
          <PolicySection title="1. 수집하는 개인정보">
            <p>필수 항목: 예약자 이름, 전화번호, 예약 날짜, 시간, 인원</p>
            <p>선택 항목: 특별 요청사항</p>
            <p>자동 처리 항목: 스팸 방지를 위한 IP 주소와 요청 시각</p>
          </PolicySection>

          <PolicySection title="2. 수집 및 이용 목적">
            <p>예약 신청 확인, 예약 가능 여부 안내, 예약 변경 및 취소 연락, 부정 이용과 자동화 요청 방지</p>
          </PolicySection>

          <PolicySection title="3. 보유 및 이용 기간">
            <p>예약 정보는 예약 처리 완료일로부터 6개월간 보관한 뒤 지체 없이 파기합니다.</p>
            <p>요청 제한에 사용하는 IP 정보는 서버 메모리에서 최대 10분간 처리되며 영구 저장하지 않습니다.</p>
            <p>관계 법령에서 별도 보관을 요구하는 경우 해당 법령이 정한 기간 동안 보관할 수 있습니다.</p>
          </PolicySection>

          <PolicySection title="4. 동의 거부 권리">
            <p>
              개인정보 수집 및 이용 동의를 거부할 수 있습니다. 다만 필수 정보 수집에 동의하지 않으면 온라인
              예약 신청이 제한되며, 전화로 문의할 수 있습니다.
            </p>
          </PolicySection>

          <PolicySection title="5. 제3자 제공 및 처리 위탁">
            <p>수집한 개인정보는 법령상 근거가 있거나 별도 동의를 받은 경우를 제외하고 제3자에게 제공하지 않습니다.</p>
            <p>
              예약 전달에 외부 서비스가 사용되는 경우 운영자는 배포 전에 해당 업체명, 위탁 업무와 보유 기간을 이
              방침에 추가하고 필요한 보호조치를 적용해야 합니다.
            </p>
          </PolicySection>

          <PolicySection title="6. 개인정보 파기">
            <p>
              보유 기간이 끝나거나 처리 목적이 달성된 개인정보는 복구할 수 없도록 삭제합니다. 종이 문서가 있는
              경우 분쇄 또는 소각합니다.
            </p>
          </PolicySection>

          <PolicySection title="7. 문의처">
            <p>개인정보 관련 문의와 열람, 정정, 삭제, 처리정지 요청은 매장으로 연락해 주세요.</p>
            <p className="font-bold">전화: 02-6954-2118</p>
          </PolicySection>
        </div>

        <aside className="mt-12 rounded-xl border border-primary/30 bg-accent/50 p-5 text-sm leading-relaxed">
          <strong>운영 전 확인:</strong> 실제 사업자명, 대표자, 사업장 주소, 개인정보 보호책임자, 예약 웹훅
          제공업체를 확정한 뒤 이 방침을 검토·보완해야 합니다.
        </aside>

        <p className="mt-8 text-sm text-muted-foreground">시행일: 2026년 6월 12일</p>
      </article>
    </main>
  )
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      <div className="space-y-2 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}
