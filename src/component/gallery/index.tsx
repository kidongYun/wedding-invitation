import { useRef, useState } from "react"
import { GALLERY_IMAGES } from "../../images"
import { LazyDiv } from "../lazyDiv"

/**
 * 갤러리 컴포넌트입니다.
 * 좌우로 넘겨 보는 사진 슬라이더를 제공합니다.
 *
 * @returns {JSX.Element} 갤러리 섹션
 */
export const Gallery = () => {
  const [slide, setSlide] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)

  // 사진 한 장의 이동 간격 (사진 너비 + 사이 여백)
  const getStep = () => {
    const [first, second] = listRef.current!
      .children as unknown as HTMLElement[]
    return second ? second.offsetLeft - first.offsetLeft : 1
  }

  const move = (idx: number) => {
    const next = Math.max(0, Math.min(GALLERY_IMAGES.length - 1, idx))
    listRef.current!.scrollTo({ left: next * getStep(), behavior: "smooth" })
  }

  return (
    <>
      <LazyDiv className="card section gallery" id="gallery">
        <h2 className="title">갤러리</h2>
        <div
          className="slider"
          ref={listRef}
          onScroll={(e) =>
            setSlide(Math.round(e.currentTarget.scrollLeft / getStep()))
          }
        >
          {GALLERY_IMAGES.map((image, idx) => (
            <div key={idx}>
              <img
                src={image}
                alt={`웨딩 사진 ${idx + 1}`}
                draggable={false}
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div className="pager">
          <button aria-label="이전 사진" onClick={() => move(slide - 1)}>
            «
          </button>
          <span>
            {slide + 1} / {GALLERY_IMAGES.length}
          </span>
          <button aria-label="다음 사진" onClick={() => move(slide + 1)}>
            »
          </button>
        </div>
      </LazyDiv>
    </>
  )
}
