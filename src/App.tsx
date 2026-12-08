import "./App.scss"
import { BGEffect } from "./component/bgEffect"
import { Cover } from "./component/cover"
import { Invitation } from "./component/invitation"
import { Calendar } from "./component/calendar"
import { Location } from "./component/location"
import { Gallery } from "./component/gallery"
import { Contact } from "./component/contact"
import { Information } from "./component/information"
import { Ending } from "./component/ending"
import { ShareButton } from "./component/shareButton"
import { NavBar } from "./component/navBar"

/**
 * 메인 애플리케이션 컴포넌트입니다.
 * 초대장의 각 섹션을 조합하여 화면을 구성합니다.
 *
 * @returns {JSX.Element} 애플리케이션 화면
 */
function App() {
  return (
    <div className="background">
      {/* 벚꽃잎이 내리는 배경 효과 */}
      <BGEffect />
      {/* 상단 바로가기 메뉴 */}
      <NavBar />
      <div className="card-view">
        <Cover />
        <Invitation />
        <Calendar />
        <Location />
        <Gallery />
        <Contact />
        <Information />
        <Ending />
        <ShareButton />
      </div>
    </div>
  )
}

export default App
