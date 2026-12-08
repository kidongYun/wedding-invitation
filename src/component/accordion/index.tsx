import { PropsWithChildren, useState } from "react"

/**
 * 제목을 누르면 내용이 펼쳐지는 접이식 컴포넌트입니다.
 *
 * @returns {JSX.Element} 아코디언
 */
export const Accordion = ({
  title,
  children,
}: PropsWithChildren<{ title: string }>) => {
  const [open, setOpen] = useState(false)

  return (
    <div className={`accordion${open ? " open" : ""}`}>
      <button
        className="accordion-title"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {title}
        <span className="chevron" />
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  )
}
