import { describe, expect, it } from "vitest"
import { MAP_ZOOM, WEDDING_DATE, WEDDING_DATE_FORMAT } from "./const"

describe("예식 일시", () => {
  it("서울 시간 기준 2027년 4월 17일 오전 11시이다", () => {
    expect(WEDDING_DATE.toISOString()).toBe("2027-04-17T02:00:00.000Z")
  })

  it("정각이면 분을 생략해 표시한다", () => {
    expect(WEDDING_DATE.format(WEDDING_DATE_FORMAT)).toBe(
      "2027년 4월 17일 토요일 오전 11시",
    )
  })
})

describe("오시는 길 지도", () => {
  it("건물 주변이 보이는 확대 수준으로 연다", () => {
    expect(MAP_ZOOM).toBe(16)
  })
})
