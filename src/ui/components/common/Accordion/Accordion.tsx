import React, { useState } from "react"
import s from "./Accordion.module.css"
import { FiChevronDown, FiChevronUp } from "react-icons/fi"

type PropsType = {
  children: any
  title: string
}

export const Accordion = React.memo(({ children, title }: PropsType) => {
  const [isOpen, setOpen] = useState(false)
  const toggleItem = () => {
    setOpen(!isOpen)
  }

  return (
    <div className={s.accordionWrapper}>
      <div className={s.accordionHead} onClick={toggleItem}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ width: "90%", lineHeight: "1" }}>{title}</div>
          {isOpen ? <FiChevronUp size={30} className={s.accIcon} /> : <FiChevronDown size={30} className={s.accIcon} />}
        </div>
      </div>
      {/* {isOpen && <div className={s.audienceAccordionDetails}>{children}</div>} */}
      <div className={`${s.audienceAccordionDetails} ${isOpen ? s.open : ""}`}>
        <div className={s.audienceAccordionInner}>{children}</div>
      </div>
    </div>
  )
})
