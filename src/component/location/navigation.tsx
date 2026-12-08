import { useKakao } from "../store"
import nmapIcon from "../../icons/nmap-icon.png"
import knaviIcon from "../../icons/knavi-icon.png"
import tmapIcon from "../../icons/tmap-icon.png"
import {
  KMAP_PLACE_ID,
  LOCATION,
  NMAP_PLACE_ID,
  WEDDING_HALL_POSITION,
} from "../../const"

/**
 * 길찾기 앱(네이버, 카카오, 티맵) 연동 버튼을 제공하는 컴포넌트입니다.
 * 지도 키가 없어도 항상 표시됩니다.
 *
 * @returns {JSX.Element} 길찾기 버튼 모음
 */
export const Navigation = () => {
  const kakao = useKakao()

  /**
   * 사용자 기기 종류(iOS, Android 등)를 확인합니다.
   */
  const checkDevice = () => {
    const userAgent = window.navigator.userAgent
    if (userAgent.match(/(iPhone|iPod|iPad)/)) {
      return "ios"
    } else if (userAgent.match(/(Android)/)) {
      return "android"
    } else {
      return "other"
    }
  }

  return (
    <div className="navigation">
      {/* 네이버 지도 연동 */}
      <button
        onClick={() => {
          // 장소 ID가 없으면 이름 검색 결과로 연결합니다.
          if (!NMAP_PLACE_ID) {
            window.open(
              `https://map.naver.com/p/search/${encodeURIComponent(LOCATION)}`,
              "_blank",
            )
            return
          }
          switch (checkDevice()) {
            case "ios":
            case "android":
              window.open(`nmap://place?id=${NMAP_PLACE_ID}`, "_self")
              break
            default:
              window.open(
                `https://map.naver.com/p/entry/place/${NMAP_PLACE_ID}`,
                "_blank",
              )
              break
          }
        }}
      >
        <img src={nmapIcon} alt="naver-map-icon" />
        네이버 지도
      </button>

      {/* 카카오 내비 연동 */}
      <button
        onClick={() => {
          switch (checkDevice()) {
            case "ios":
            case "android":
              if (kakao) {
                kakao.Navi.start({
                  name: LOCATION,
                  x: WEDDING_HALL_POSITION[0],
                  y: WEDDING_HALL_POSITION[1],
                  coordType: "wgs84",
                })
              } else {
                // 카카오 SDK를 사용할 수 없으면 길찾기 웹 페이지로 연결합니다.
                window.open(
                  `https://map.kakao.com/link/to/${KMAP_PLACE_ID}`,
                  "_self",
                )
              }
              break
            default:
              window.open(
                `https://map.kakao.com/link/map/${KMAP_PLACE_ID}`,
                "_blank",
              )
              break
          }
        }}
      >
        <img src={knaviIcon} alt="kakao-navi-icon" />
        카카오 내비
      </button>

      {/* 티맵 연동 */}
      <button
        onClick={() => {
          switch (checkDevice()) {
            case "ios":
            case "android": {
              const params = new URLSearchParams({
                goalx: WEDDING_HALL_POSITION[0].toString(),
                goaly: WEDDING_HALL_POSITION[1].toString(),
                goalName: LOCATION,
              })
              window.open(`tmap://route?${params.toString()}`, "_self")
              break
            }
            default: {
              alert("모바일에서 확인하실 수 있습니다.")
              break
            }
          }
        }}
      >
        <img src={tmapIcon} alt="t-map-icon" />
        티맵
      </button>
    </div>
  )
}
