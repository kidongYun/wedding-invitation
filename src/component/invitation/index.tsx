import {
  BRIDE_FULLNAME,
  BRIDE_FATHER,
  BRIDE_MOTHER,
  GROOM_FULLNAME,
  GROOM_FATHER,
  GROOM_MOTHER,
  GROOM_TITLE,
  BRIDE_TITLE,
} from "../../const"
import { LazyDiv } from "../lazyDiv"

/**
 * 혼주와 자녀 이름 한 줄입니다. 혼주 성함이 없으면 이름만 표시합니다.
 */
const Family = ({
  parents,
  title,
  name,
}: {
  parents: string[]
  title: string
  name: string
}) => {
  const names = parents.filter(Boolean).join(" · ")
  return (
    <div className="name">
      {names && (
        <>
          {names}
          <span className="relation">
            의 <span className="relation-name">{title}</span>
          </span>{" "}
        </>
      )}
      {name}
    </div>
  )
}

/**
 * 초대 메시지와 혼주 정보를 표시하는 컴포넌트입니다.
 *
 * @returns {JSX.Element} 모시는 글 섹션
 */
export const Invitation = () => {
  return (
    <LazyDiv className="card section invitation" id="invitation">
      <h2 className="title">두 사람, 하나 되는 날</h2>

      {/* 초대 문구 */}
      <div className="content">벚꽃이 흩날리는 따스한 봄날,</div>
      <div className="content">소중한 분들을 모시고</div>
      <div className="content">사랑의 약속을 하려고 합니다.</div>
      <div className="break" />
      <div className="content">해마다 다시 피는 벚꽃처럼</div>
      <div className="content">늘 처음의 설렘을 간직하는</div>
      <div className="content">부부가 되겠습니다.</div>
      <div className="break" />
      <div className="content">꽃길의 첫걸음에 함께하시어</div>
      <div className="content">저희의 앞날을 축복해 주세요.</div>

      <div className="break" />

      {/* 혼주 및 신랑 정보 */}
      <Family
        parents={[GROOM_FATHER, GROOM_MOTHER]}
        title={GROOM_TITLE}
        name={GROOM_FULLNAME}
      />
      {/* 혼주 및 신부 정보 */}
      <Family
        parents={[BRIDE_FATHER, BRIDE_MOTHER]}
        title={BRIDE_TITLE}
        name={BRIDE_FULLNAME}
      />
    </LazyDiv>
  )
}
