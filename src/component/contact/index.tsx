import { BRIDE_INFO, GROOM_INFO } from "../../const"
import PhoneIcon from "../../icons/phone-flip-icon.svg?react"
import EnvelopeIcon from "../../icons/envelope-icon.svg?react"
import { Accordion } from "../accordion"
import { LazyDiv } from "../lazyDiv"

const SIDES = [
  { title: "신랑측", people: GROOM_INFO },
  { title: "신부측", people: BRIDE_INFO },
]

/**
 * 신랑/신부측에 전화 및 문자를 보낼 수 있는 연락처 섹션입니다.
 *
 * @returns {JSX.Element} 연락처 섹션
 */
export const Contact = () => (
  <LazyDiv className="card section contact" id="contact">
    <h2 className="title">연락처</h2>
    {SIDES.map(({ title, people }) => (
      <Accordion key={title} title={title}>
        {people
          .filter(({ phone }) => !!phone)
          .map(({ relation, name, phone }) => (
            <div className="row" key={relation}>
              <div>
                <span className="relation">{relation}</span> {name}
              </div>
              <div className="actions">
                <a
                  className="round"
                  href={`tel:${phone}`}
                  aria-label={`${name} 전화`}
                >
                  <PhoneIcon />
                </a>
                <a
                  className="round"
                  href={`sms:${phone}`}
                  aria-label={`${name} 문자`}
                >
                  <EnvelopeIcon />
                </a>
              </div>
            </div>
          ))}
      </Accordion>
    ))}
  </LazyDiv>
)
