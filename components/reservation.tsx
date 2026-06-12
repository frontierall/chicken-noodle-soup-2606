"use client"

import { useState } from "react"
import {
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  LoaderCircle,
  MessageSquare,
  Phone,
  User,
  Users,
} from "lucide-react"
import { Reveal } from "@/components/reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  getSeoulDate,
  type ReservationDetails,
  type ReservationSubmission,
} from "@/lib/reservation"

const timeSlots = [
  { group: "점심 피크 (11:30 - 14:00)", times: ["11:30", "12:00", "12:30", "13:00", "13:30"] },
  { group: "저녁 (17:00 - 21:00)", times: ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"] },
]

function createInitialForm(): ReservationSubmission {
  return {
    date: "",
    time: "",
    guests: "",
    name: "",
    phone: "",
    request: "",
    privacyConsent: false,
    website: "",
    startedAt: Date.now(),
  }
}

export function Reservation() {
  const [form, setForm] = useState<ReservationSubmission>(createInitialForm)
  const [confirmed, setConfirmed] = useState<ReservationDetails | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const update = <K extends keyof ReservationSubmission>(key: K, value: ReservationSubmission[K]) =>
    setForm((previous) => ({ ...previous, [key]: value }))

  const valid = Boolean(
    form.date &&
      form.time &&
      form.guests &&
      form.name.trim() &&
      form.phone.trim() &&
      form.privacyConsent,
  )

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid || submitting) return

    setSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      })
      const result = (await response.json()) as {
        ok: boolean
        message?: string
        reservation?: ReservationDetails
      }

      if (!response.ok || !result.ok || !result.reservation) {
        throw new Error(result.message || "예약 신청을 처리하지 못했습니다.")
      }

      setConfirmed(result.reservation)
      window.scrollTo({ top: document.getElementById("reservation")?.offsetTop ?? 0, behavior: "smooth" })
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "예약 신청 중 오류가 발생했습니다.")
    } finally {
      setSubmitting(false)
    }
  }

  function resetForm() {
    setConfirmed(null)
    setForm(createInitialForm())
    setError("")
  }

  return (
    <section id="reservation" className="bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">RESERVATION</p>
          <h2 className="text-balance text-3xl font-black text-foreground sm:text-4xl">예약하기</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            간편하게 예약하고 기다림 없이 든든한 한 끼를 즐기세요
          </p>
        </Reveal>

        <Reveal>
          {confirmed ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm" aria-live="polite">
              <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-primary">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mb-2 text-2xl font-black text-card-foreground">예약이 접수되었습니다</h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                {confirmed.name}님, 아래 내용으로 예약을 확인했습니다.
              </p>

              <dl className="mb-6 divide-y divide-border rounded-xl bg-secondary text-left">
                <Row icon={CalendarDays} label="날짜" value={confirmed.date} />
                <Row icon={Clock} label="시간" value={confirmed.time} />
                <Row icon={Users} label="인원" value={`${confirmed.guests}명`} />
                <Row icon={User} label="이름" value={confirmed.name} />
                <Row icon={Phone} label="연락처" value={confirmed.phone} />
                {confirmed.request && <Row icon={MessageSquare} label="요청사항" value={confirmed.request} />}
              </dl>

              <p className="mb-6 rounded-lg bg-accent/60 px-4 py-3 text-sm font-medium text-accent-foreground">
                예약 확정 후 문자로 안내드립니다
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="text-sm font-bold text-primary transition-colors hover:text-primary/80"
              >
                다시 예약하기
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="날짜" htmlFor="date">
                  <Input
                    id="date"
                    type="date"
                    min={getSeoulDate()}
                    value={form.date}
                    onChange={(event) => update("date", event.target.value)}
                    className="h-12"
                    required
                  />
                </Field>

                <Field label="시간" htmlFor="time">
                  <Select value={form.time} onValueChange={(value) => update("time", value ?? "")}>
                    <SelectTrigger id="time" className="h-12 w-full">
                      <SelectValue placeholder="시간 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <div key={slot.group}>
                          <p className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">{slot.group}</p>
                          {slot.times.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </div>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field label="인원 수" htmlFor="guests">
                <Select value={form.guests} onValueChange={(value) => update("guests", value ?? "")}>
                  <SelectTrigger id="guests" className="h-12 w-full">
                    <SelectValue placeholder="인원 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 8 }, (_, index) => index + 1).map((guestCount) => (
                      <SelectItem key={guestCount} value={String(guestCount)}>
                        {guestCount}명{guestCount <= 2 ? " (바 좌석 가능)" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-1.5 text-xs text-muted-foreground">참고: 혼밥 바 좌석은 1-2명만 가능합니다</p>
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="이름" htmlFor="name">
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    placeholder="홍길동"
                    autoComplete="name"
                    maxLength={30}
                    className="h-12"
                    required
                  />
                </Field>
                <Field label="전화번호" htmlFor="phone">
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="010-1234-5678"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={20}
                    className="h-12"
                    required
                  />
                </Field>
              </div>

              <Field label="특별 요청 (선택)" htmlFor="request">
                <Textarea
                  id="request"
                  value={form.request}
                  onChange={(event) => update("request", event.target.value)}
                  placeholder='예: "혼밥 바 좌석 원함"'
                  maxLength={500}
                  className="min-h-20 resize-none"
                />
              </Field>

              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <Label htmlFor="website">웹사이트</Label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  value={form.website}
                  onChange={(event) => update("website", event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="rounded-xl border border-border bg-secondary/60 p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                  <input
                    type="checkbox"
                    checked={form.privacyConsent}
                    onChange={(event) => update("privacyConsent", event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                    required
                  />
                  <span>
                    <strong>[필수] 개인정보 수집 및 이용에 동의합니다.</strong>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      이름·전화번호·예약 정보를 예약 처리 목적으로 수집하며, 처리 완료 후 6개월간 보관합니다.
                    </span>
                  </span>
                </label>
                <a href="/privacy" className="mt-2 inline-block text-xs font-bold text-primary hover:underline">
                  개인정보 처리방침 전문 보기
                </a>
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!valid || submitting}
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-primary-foreground shadow-lg transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <CalendarCheck className="h-5 w-5" />}
                {submitting ? "예약 신청 중..." : "예약 신청하기"}
              </button>
              <p className="text-center text-xs text-muted-foreground">예약 확정 후 문자로 안내드립니다</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      {children}
    </div>
  )
}

function Row({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <dt className="w-20 shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-semibold text-card-foreground">{value}</dd>
    </div>
  )
}
