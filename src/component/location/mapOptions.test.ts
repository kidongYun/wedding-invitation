import { describe, expect, it } from "vitest"
import { getMapGestureOptions } from "./mapOptions"

describe("getMapGestureOptions", () => {
  it("터치 기기에서는 두 손가락 확대만 허용하고 드래그는 막는다", () => {
    expect(getMapGestureOptions(true)).toEqual({
      draggable: false,
      pinchZoom: true,
      scrollWheel: false,
    })
  })

  it("마우스 환경에서는 드래그를 허용하고 휠 확대는 막는다", () => {
    expect(getMapGestureOptions(false)).toMatchObject({
      draggable: true,
      scrollWheel: false,
    })
  })
})
