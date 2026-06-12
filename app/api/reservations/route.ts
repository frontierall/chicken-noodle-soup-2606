import { NextRequest, NextResponse } from "next/server"
import { validateReservation } from "@/lib/reservation"

export const runtime = "nodejs"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000
const RATE_LIMIT_MAX_REQUESTS = 5
const MAX_BODY_SIZE = 10_000

type RateLimitEntry = { count: number; resetAt: number }

const globalRateLimit = globalThis as typeof globalThis & {
  reservationRateLimit?: Map<string, RateLimitEntry>
}

const rateLimit = globalRateLimit.reservationRateLimit ?? new Map<string, RateLimitEntry>()
globalRateLimit.reservationRateLimit = rateLimit

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return response("허용되지 않은 요청입니다.", 403)
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > MAX_BODY_SIZE) {
    return response("요청 데이터가 너무 큽니다.", 413)
  }

  const clientId = getClientId(request)
  if (!consumeRateLimit(clientId)) {
    return response("요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.", 429)
  }

  let body: unknown
  try {
    const rawBody = await request.text()
    if (rawBody.length > MAX_BODY_SIZE) {
      return response("요청 데이터가 너무 큽니다.", 413)
    }
    body = JSON.parse(rawBody)
  } catch {
    return response("예약 정보를 읽을 수 없습니다.", 400)
  }

  const validation = validateReservation(body)
  if (!validation.success) {
    return response(validation.message, 400)
  }

  const webhookUrl = process.env.RESERVATION_WEBHOOK_URL
  if (!webhookUrl) {
    return response("현재 온라인 예약을 준비 중입니다. 전화로 문의해 주세요.", 503)
  }

  let parsedWebhookUrl: URL
  try {
    parsedWebhookUrl = new URL(webhookUrl)
    if (parsedWebhookUrl.protocol !== "https:") throw new Error("HTTPS required")
  } catch {
    return response("예약 시스템 설정을 확인해 주세요.", 503)
  }

  const reservation = {
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    ...validation.data,
  }

  try {
    const webhookResponse = await fetch(parsedWebhookUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.RESERVATION_WEBHOOK_SECRET
          ? { authorization: `Bearer ${process.env.RESERVATION_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify(reservation),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    })

    if (!webhookResponse.ok) {
      return response("예약 전달에 실패했습니다. 잠시 후 다시 시도해 주세요.", 502)
    }
  } catch {
    return response("예약 시스템에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.", 502)
  }

  return NextResponse.json({ ok: true, reservation })
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  if (!origin) return true

  try {
    return new URL(origin).host === request.nextUrl.host
  } catch {
    return false
  }
}

function getClientId(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
}

function consumeRateLimit(clientId: string) {
  const now = Date.now()

  if (rateLimit.size > 1_000) {
    for (const [key, entry] of rateLimit) {
      if (entry.resetAt <= now) rateLimit.delete(key)
    }
  }

  const current = rateLimit.get(clientId)

  if (!current || current.resetAt <= now) {
    rateLimit.set(clientId, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) return false
  current.count += 1
  return true
}

function response(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status })
}
