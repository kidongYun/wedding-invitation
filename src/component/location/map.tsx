import { useEffect, useRef } from "react"
import { useNaver } from "../store"
import { MAP_ZOOM, WEDDING_HALL_POSITION } from "../../const"
import { NAVER_MAP_CLIENT_ID } from "../../env"
import { getMapGestureOptions } from "./mapOptions"

/**
 * 지도를 표시하는 컴포넌트입니다.
 *
 * @returns {JSX.Element} 지도 컴포넌트
 */
export const Map = () => {
  // 네이버 지도 클라이언트 ID가 설정되어 있을 때만 지도를 렌더링합니다.
  return NAVER_MAP_CLIENT_ID ? <NaverMap /> : null
}

/**
 * 네이버 지도를 실제로 렌더링하는 내부 컴포넌트입니다.
 */
const NaverMap = () => {
  const naver = useNaver()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 네이버 지도 SDK가 로드되면 지도를 초기화합니다.
    if (naver) {
      const map = new naver.maps.Map(ref.current, {
        center: new naver.maps.LatLng(
          WEDDING_HALL_POSITION[1],
          WEDDING_HALL_POSITION[0],
        ),
        zoom: MAP_ZOOM,
        ...getMapGestureOptions(
          window.matchMedia("(pointer: coarse)").matches,
        ),
      })

      // 마커 추가
      new naver.maps.Marker({
        position: new naver.maps.LatLng(
          WEDDING_HALL_POSITION[1],
          WEDDING_HALL_POSITION[0],
        ),
        map,
      })

      return () => {
        map.destroy()
      }
    }
  }, [naver])

  return (
    <div className="map-wrapper">
      {/* 지도가 렌더링될 실제 요소 */}
      <div className="map-inner" ref={ref}></div>
    </div>
  )
}
