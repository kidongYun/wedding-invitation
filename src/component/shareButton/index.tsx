import {
  BRIDE_FULLNAME,
  GROOM_FULLNAME,
  LOCATION,
  SHARE_ADDRESS,
  SHARE_ADDRESS_TITLE,
  WEDDING_DATE,
  WEDDING_DATE_FORMAT,
} from "../../const"
import { KAKAO_SDK_JS_KEY } from "../../env"
import ktalkIcon from "../../icons/ktalk-icon.png"
import { LazyDiv } from "../lazyDiv"
import { useKakao } from "../store"

const baseUrl = import.meta.env.BASE_URL

/**
 * 카카오톡으로 초대장을 공유할 수 있는 버튼 컴포넌트입니다.
 * 카카오 SDK 키가 없으면 카카오톡 공유 버튼은 숨기고 링크 복사만 표시합니다.
 *
 * @returns {JSX.Element} 공유 버튼 섹션
 */
export const ShareButton = () => {
  const kakao = useKakao()
  return (
    <LazyDiv className="card share-button" id="share">
      {KAKAO_SDK_JS_KEY && (
        <button
          className="ktalk-share"
          onClick={() => {
            // 카카오 SDK 로드 전이면 무시
            if (!kakao) {
              return
            }

            // 카카오톡 공유 전송 (위치 기반 템플릿 사용)
            kakao.Share.sendDefault({
              objectType: "location",
              address: SHARE_ADDRESS,
              addressTitle: SHARE_ADDRESS_TITLE,
              content: {
                title: `${GROOM_FULLNAME} ❤️ ${BRIDE_FULLNAME}의 결혼식에 초대합니다.`,
                description:
                  WEDDING_DATE.format(WEDDING_DATE_FORMAT) + "\n" + LOCATION,
                imageUrl:
                  window.location.protocol +
                  "//" +
                  window.location.host +
                  baseUrl +
                  "/preview_image.png",
                link: {
                  mobileWebUrl:
                    window.location.protocol +
                    "//" +
                    window.location.host +
                    baseUrl,
                  webUrl:
                    window.location.protocol +
                    "//" +
                    window.location.host +
                    baseUrl,
                },
              },
              buttons: [
                {
                  title: "초대장 보기",
                  link: {
                    mobileWebUrl:
                      window.location.protocol +
                      "//" +
                      window.location.host +
                      baseUrl,
                    webUrl:
                      window.location.protocol +
                      "//" +
                      window.location.host +
                      baseUrl,
                  },
                },
              ],
            })
          }}
        >
          <img src={ktalkIcon} alt="" /> 카카오톡 공유
        </button>
      )}
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href)
            alert("링크가 복사되었습니다.")
          } catch {
            alert("복사에 실패했습니다.")
          }
        }}
      >
        ⧉ 링크 복사
      </button>
    </LazyDiv>
  )
}
