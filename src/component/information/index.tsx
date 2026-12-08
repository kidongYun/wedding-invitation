import { BRIDE_INFO, GROOM_INFO, MEAL_INFO } from "../../const"
import { Accordion } from "../accordion"
import { Button } from "../button"
import { LazyDiv } from "../lazyDiv"

const SIDES = [
  { title: "신랑측", people: GROOM_INFO },
  { title: "신부측", people: BRIDE_INFO },
]

// 계좌가 하나도 없는 쪽은 목록에서 제외합니다.
const ACCOUNT_SIDES = SIDES.filter(({ people }) =>
  people.some(({ account }) => !!account),
)

/**
 * 식사 정보 안내 컴포넌트입니다.
 */
export const Information1 = () => {
  return (
    <>
      <h2 className="title">식사 안내</h2>
      <div className="info-card">
        <div className="content">
          {MEAL_INFO.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
    </>
  )
}

/**
 * 축의금 계좌번호 안내 컴포넌트입니다.
 * 신랑측, 신부측 계좌번호를 접이식 목록으로 보여줍니다.
 */
export const Information2 = () => (
  <>
    <h2 className="title">마음 전하는 곳</h2>
    <div className="content">축하의 마음을 담아 축의금을 전달해 보세요.</div>
    <div className="break" />
    {ACCOUNT_SIDES.map(({ title, people }) => (
      <Accordion key={title} title={title}>
        {people
          .filter(({ account }) => !!account)
          .map(({ relation, name, account }) => (
            <div className="row" key={relation}>
              <div>
                <span className="relation">{relation}</span> {name}
                <div className="account">{account}</div>
              </div>
              <Button
                onClick={async () => {
                  try {
                    // 계좌번호 복사 기능
                    await navigator.clipboard.writeText(account)
                    alert(account + "\n복사되었습니다.")
                  } catch {
                    alert("복사에 실패했습니다.")
                  }
                }}
              >
                복사하기
              </Button>
            </div>
          ))}
      </Accordion>
    ))}
  </>
)

/**
 * 정보 안내(축의금, 식사)를 통합하여 표시하는 컴포넌트입니다.
 *
 * @returns {JSX.Element} 정보 안내 섹션
 */
export const Information = () => {
  const hasMeal = MEAL_INFO.length > 0

  return (
    <>
      {/* 등록된 계좌가 있을 때만 표시합니다. */}
      {ACCOUNT_SIDES.length > 0 && (
        <LazyDiv className="card section information" id="account">
          <Information2 />
        </LazyDiv>
      )}
      {hasMeal && (
        <LazyDiv className="card section information">
          <Information1 />
        </LazyDiv>
      )}
    </>
  )
}
