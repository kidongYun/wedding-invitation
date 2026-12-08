import { useEffect, useState } from "react"
import { BRIDE_INFO, GROOM_INFO } from "../../const"

// 등록된 계좌가 없으면 계좌 섹션이 없으므로 메뉴에서도 제외합니다.
const HAS_ACCOUNT = [...GROOM_INFO, ...BRIDE_INFO].some(
  ({ account }) => !!account,
)

const MENUS = [
  ["main", "메인"],
  ["invitation", "인사말"],
  ["calendar", "달력"],
  ["location", "오시는 길"],
  ["gallery", "갤러리"],
  ["contact", "연락처"],
  ["account", "마음 전하기"],
  ["ending", "마지막 인사"],
  ["share", "공유"],
].filter(([id]) => id !== "account" || HAS_ACCOUNT)

/**
 * 스크롤하면 상단에 나타나는 바로가기 메뉴입니다.
 * 현재 보고 있는 섹션을 강조합니다.
 *
 * @returns {JSX.Element} 상단 메뉴
 */
export const NavBar = () => {
  const [active, setActive] = useState("main")

  useEffect(() => {
    const onScroll = () => {
      const passed = MENUS.filter(([id]) => {
        const section = document.getElementById(id)
        return (
          section &&
          section.getBoundingClientRect().top < window.innerHeight / 3
        )
      })
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      const current = atBottom ? MENUS[MENUS.length - 1] : passed.at(-1)
      setActive(current ? current[0] : "main")
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // 활성화된 메뉴가 보이도록 가로 스크롤합니다.
  useEffect(() => {
    const button = document.getElementById(`nav-${active}`)
    const list = button?.parentElement
    if (!button || !list) return
    list.scrollTo({
      left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2,
      behavior: "smooth",
    })
  }, [active])

  return (
    <nav className={`nav-bar${active === "main" ? "" : " visible"}`}>
      {MENUS.map(([id, label]) => (
        <button
          key={id}
          id={`nav-${id}`}
          className={id === active ? "active" : undefined}
          onClick={() =>
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
          }
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
