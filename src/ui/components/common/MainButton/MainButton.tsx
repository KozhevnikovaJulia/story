import React from "react"
import s from "./MainButton.module.css"

type PropsType = {
  onClick?: () => void
  isDisabled?: boolean
  title: string
  type?: "submit" | "reset" | "button"
  width?: string
}

export const MainButton = React.memo(({ onClick, title, type, width, isDisabled }: PropsType) => {
  return (
    <button className={s.btn} onClick={onClick} disabled={isDisabled} type={type} style={width ? { width: width } : {}}>
      {title}
    </button>
  )
})
