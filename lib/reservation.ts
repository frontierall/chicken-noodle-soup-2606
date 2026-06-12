export const RESERVATION_TIMES = [
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
] as const

export type ReservationDetails = {
  date: string
  time: string
  guests: string
  name: string
  phone: string
  request: string
}

export type ReservationSubmission = ReservationDetails & {
  privacyConsent: boolean
  website: string
  startedAt: number
}

type ValidationResult =
  | { success: true; data: ReservationDetails }
  | { success: false; message: string }

const PHONE_PATTERN = /^0\d{8,10}$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function getSeoulDate() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date())

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

export function validateReservation(value: unknown): ValidationResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return invalid("예약 정보를 확인해 주세요.")
  }

  const input = value as Record<string, unknown>
  const date = readString(input.date, 10)
  const time = readString(input.time, 5)
  const guests = readString(input.guests, 2)
  const name = readString(input.name, 30)
  const phone = readString(input.phone, 20)
  const request = readString(input.request, 500, true)
  const website = readString(input.website, 200, true)

  if ([date, time, guests, name, phone, request, website].includes(null)) {
    return invalid("입력값이 허용된 길이를 초과했습니다.")
  }

  if (website) {
    return invalid("요청을 처리할 수 없습니다.")
  }

  if (input.privacyConsent !== true) {
    return invalid("개인정보 수집 및 이용에 동의해 주세요.")
  }

  if (!DATE_PATTERN.test(date!) || !isValidDate(date!) || date! < getSeoulDate()) {
    return invalid("오늘 이후의 예약 날짜를 선택해 주세요.")
  }

  if (!RESERVATION_TIMES.includes(time! as (typeof RESERVATION_TIMES)[number])) {
    return invalid("예약 가능한 시간을 선택해 주세요.")
  }

  const guestCount = Number(guests)
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 8) {
    return invalid("예약 인원은 1명부터 8명까지 선택할 수 있습니다.")
  }

  if (name!.length < 2) {
    return invalid("예약자 이름을 2자 이상 입력해 주세요.")
  }

  const normalizedPhone = phone!.replace(/\D/g, "")
  if (!PHONE_PATTERN.test(normalizedPhone)) {
    return invalid("올바른 국내 전화번호를 입력해 주세요.")
  }

  const startedAt = input.startedAt
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) {
    return invalid("예약 양식을 다시 열어 주세요.")
  }

  const elapsed = Date.now() - startedAt
  if (elapsed < 3_000 || elapsed > 2 * 60 * 60 * 1_000) {
    return invalid("예약 양식을 다시 확인한 후 제출해 주세요.")
  }

  return {
    success: true,
    data: {
      date: date!,
      time: time!,
      guests: String(guestCount),
      name: name!,
      phone: normalizedPhone,
      request: request!,
    },
  }
}

function readString(value: unknown, maxLength: number, optional = false) {
  if (value === undefined && optional) return ""
  if (typeof value !== "string") return null

  const normalized = value.trim()
  if (normalized.length > maxLength || (!optional && normalized.length === 0)) return null
  return normalized
}

function invalid(message: string): ValidationResult {
  return { success: false, message }
}

function isValidDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}
