import { ENDING_IMAGE } from "../../images"
import { LazyDiv } from "../lazyDiv"

/**
 * 마지막 감사 인사 섹션입니다.
 *
 * @returns {JSX.Element} 마지막 인사 섹션
 */
export const Ending = () => (
  <LazyDiv className="card section ending" id="ending">
    <h2 className="title">감사합니다</h2>
    <img src={ENDING_IMAGE} alt="웨딩 사진" />
    <p>귀한 걸음으로 축복해 주셔서 감사합니다.</p>
    <p>예쁘게 잘 살겠습니다.</p>
  </LazyDiv>
)
