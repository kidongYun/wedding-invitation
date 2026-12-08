import { Map } from "./map"
import { Navigation } from "./navigation"
import CarIcon from "../../icons/car-icon.svg?react"
import BusIcon from "../../icons/bus-icon.svg?react"
import { LazyDiv } from "../lazyDiv"
import PhoneIcon from "../../icons/phone-flip-icon.svg?react"
import { LOCATION, LOCATION_ADDRESS, LOCATION_PHONE } from "../../const"

/**
 * 오시는 길 정보를 표시하는 컴포넌트입니다.
 * 지도와 대중교통, 자가용 이용 방법을 안내합니다.
 *
 * @returns {JSX.Element} 오시는 길 섹션
 */
export const Location = () => {
  return (
    <>
      {/* 지도 및 주소 섹션 */}
      <LazyDiv className="card section location" id="location">
        <h2 className="title">오시는 길</h2>
        <div className="addr">
          <div className="place">{LOCATION}</div>
          <button
            className="detail"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(LOCATION_ADDRESS)
                alert("주소가 복사되었습니다.")
              } catch {
                alert("복사에 실패했습니다.")
              }
            }}
          >
            {LOCATION_ADDRESS} ⧉
          </button>
          {LOCATION_PHONE && (
            <a className="tel" href={`tel:${LOCATION_PHONE}`}>
              <PhoneIcon /> {LOCATION_PHONE}
            </a>
          )}
        </div>
        <Map />
        <Navigation />
      </LazyDiv>

      {/* 대중교통 및 자가용 안내 섹션 */}
      <LazyDiv className="card location">
        {/* 대중교통 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <BusIcon className="transportation-icon" />
          </div>
          <div className="heading">대중교통</div>
          <div />
          <div className="content">
            지하철 9호선 <b>국회의사당역</b> 하차
          </div>
          <div />
          <div className="content">
            <b>6번 출구</b>로 나오셔서 도보 이동
          </div>
        </div>

        {/* 자가용 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <CarIcon className="transportation-icon" />
          </div>
          <div className="heading">자가용</div>
          <div />
          <div className="content">
            네이버 지도, 카카오 내비, 티맵 등에서
            <br />
            <b>국회 소통관</b> 검색
          </div>
          <div />
          <div className="content">
            주차는 <b>국회의사당 내</b>에 하시면 됩니다.
          </div>
        </div>
      </LazyDiv>
    </>
  )
}
