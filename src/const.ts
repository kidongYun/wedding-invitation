import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import "dayjs/locale/ko"

// dayjs 설정: UTC 및 타임존 플러그인 확장, 한국어 로캘 설정
dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.locale("ko")

export { dayjs }

/**
 * 예식 일시 설정
 * Asia/Seoul 타임존 기준으로 설정합니다.
 */
export const WEDDING_DATE = dayjs.tz("2027-04-17 11:00", "Asia/Seoul")

/**
 * 예식 일시 포맷
 * 분이 0이면 분을 생략하고, 그 외에는 표시합니다.
 * 예: 2027년 4월 17일 토요일 오전 11시
 */
export const WEDDING_DATE_FORMAT = `YYYY년 MMMM D일 dddd A h시${WEDDING_DATE.minute() === 0 ? "" : " m분"}`

/**
 * 예식 당월 휴무일 (달력 표시용)
 * 예: 8월이라면 광복절은 [15]
 */
export const HOLIDAYS: number[] = []

/**
 * 예식 장소 명칭
 */
export const LOCATION = "여의도 국회의사당 소통관"

/**
 * 예식 장소 상세 주소
 */
export const LOCATION_ADDRESS = "서울특별시 영등포구 의사당대로 1 (여의도동)"

/**
 * 예식장 전화번호 (빈 문자열이면 전화 버튼을 숨깁니다)
 */
export const LOCATION_PHONE = "02-6788-2114"

/**
 * 카카오톡 공유 시 사용할 위치 정보 주소
 * 필요에 따라 LOCATION과 다르게 설정할 수 있습니다.
 */
export const SHARE_ADDRESS = LOCATION

/**
 * 카카오톡 공유 시 표시될 위치 제목
 */
export const SHARE_ADDRESS_TITLE = LOCATION

/**
 * 지도 서비스(네이버, 카카오)에 사용할 좌표 [경도, 위도]
 */
export const WEDDING_HALL_POSITION = [126.912772, 37.53032]

/**
 * 오시는 길 지도의 처음 확대 수준
 * 네이버 지도는 숫자가 클수록 확대되며 21이 최대입니다.
 * 20 이상은 건물 안쪽만 보여, 건물 모양이 보이는 19를 사용합니다.
 */
export const MAP_ZOOM = 19

/**
 * 네이버 지도 장소 ID (NMAP_PLACE_ID)
 * 네이버 지도에서 장소 검색 후 URL의 숫자 부분을 입력합니다.
 * 0이면 장소 이름 검색으로 연결합니다.
 */
export const NMAP_PLACE_ID = 0

/**
 * 카카오 지도 장소 ID (KMAP_PLACE_ID)
 * 카카오 지도에서 장소 상세보기 클릭 후 URL의 숫자 부분을 입력합니다.
 */
export const KMAP_PLACE_ID = 17990759

/**
 * 연락처와 계좌번호는 저장소에 남기지 않고 환경 변수(.env, GitHub Secrets)에서 가져옵니다.
 * vite.config.ts에서도 이 파일을 읽으므로 `?.`를 유지해야 합니다.
 * 값이 비어 있는 항목은 화면에 표시하지 않습니다.
 */
const GROOM_PHONE: string = import.meta.env?.VITE_GROOM_PHONE ?? ""
const BRIDE_PHONE: string = import.meta.env?.VITE_BRIDE_PHONE ?? ""

// 계좌 형식: "은행명 계좌번호" (예: "OO은행 000-000000-00000")
const GROOM_ACCOUNT: string = import.meta.env?.VITE_GROOM_ACCOUNT ?? ""
const GROOM_FATHER_ACCOUNT: string =
  import.meta.env?.VITE_GROOM_FATHER_ACCOUNT ?? ""
const GROOM_MOTHER_ACCOUNT: string =
  import.meta.env?.VITE_GROOM_MOTHER_ACCOUNT ?? ""
const BRIDE_ACCOUNT: string = import.meta.env?.VITE_BRIDE_ACCOUNT ?? ""
const BRIDE_FATHER_ACCOUNT: string =
  import.meta.env?.VITE_BRIDE_FATHER_ACCOUNT ?? ""
const BRIDE_MOTHER_ACCOUNT: string =
  import.meta.env?.VITE_BRIDE_MOTHER_ACCOUNT ?? ""

// 신부 정보 설정
export const BRIDE_FULLNAME = "최다래"
export const BRIDE_FIRSTNAME = "다래"
export const BRIDE_FATHER = "최시억"
export const BRIDE_MOTHER = "주선미"

/**
 * 신부측 연락처 및 계좌 정보
 */
export const BRIDE_INFO = [
  {
    relation: "신부",
    name: BRIDE_FULLNAME,
    phone: BRIDE_PHONE,
    account: BRIDE_ACCOUNT,
  },
  {
    relation: "신부 아버지",
    name: BRIDE_FATHER,
    phone: "",
    account: BRIDE_FATHER_ACCOUNT,
  },
  {
    relation: "신부 어머니",
    name: BRIDE_MOTHER,
    phone: "",
    account: BRIDE_MOTHER_ACCOUNT,
  },
]

// 신랑 정보 설정
export const GROOM_FULLNAME = "윤기동"
export const GROOM_FIRSTNAME = "기동"
export const GROOM_FATHER = "故 윤상희"
export const GROOM_MOTHER = "김성숙"

/**
 * 신랑측 연락처 및 계좌 정보
 */
export const GROOM_INFO = [
  {
    relation: "신랑",
    name: GROOM_FULLNAME,
    phone: GROOM_PHONE,
    account: GROOM_ACCOUNT,
  },
  {
    relation: "신랑 아버지",
    name: GROOM_FATHER,
    phone: "",
    account: GROOM_FATHER_ACCOUNT,
  },
  {
    relation: "신랑 어머니",
    name: GROOM_MOTHER,
    phone: "",
    account: GROOM_MOTHER_ACCOUNT,
  },
]

/**
 * 식사 안내 문구 (한 줄에 하나씩, 비어 있으면 식사 안내를 숨깁니다)
 */
export const MEAL_INFO: string[] = []
