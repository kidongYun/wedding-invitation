import {
  BRIDE_FULLNAME,
  GROOM_FULLNAME,
  LOCATION,
  WEDDING_DATE,
} from "../../const"
import { COVER_IMAGE } from "../../images"
import { LazyDiv } from "../lazyDiv"

/**
 * 초대장의 메인 커버 섹션입니다.
 * 신랑/신부 이름, 예식 일시, 장소와 대표 사진을 표시합니다.
 *
 * @returns {JSX.Element} 커버 섹션
 */
export const Cover = () => {
  return (
    <LazyDiv className="card cover" id="main">
      <div className="label">WEDDING</div>
      <div className="names">
        {GROOM_FULLNAME}
        <br />
        {BRIDE_FULLNAME}
      </div>
      <div className="date">{WEDDING_DATE.format("YYYY.MM.DD")}</div>
      <div className="info">
        {WEDDING_DATE.format(
          WEDDING_DATE.minute() === 0 ? "dddd A h시" : "dddd A h시 m분",
        )}
        <br />
        {LOCATION}
      </div>
      <img src={COVER_IMAGE} alt="웨딩 사진" />
      <div className="message">May our days bloom with love.</div>
    </LazyDiv>
  )
}
