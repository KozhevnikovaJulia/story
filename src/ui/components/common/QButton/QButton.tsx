import React from "react"
import s from "./QButton.module.css"
import { FiCheck } from "react-icons/fi"
import { useAppStore } from "../../../../store/app.store"

type PropsType = {
  number: number
}

export const QButton = React.memo(({ number }: PropsType) => {
  const { questionNumber, setQuestionNumber } = useAppStore()

  const onClickNumberBtn = () => {
    setQuestionNumber(number)
  }
  return (
    <button className={s.btn} onClick={onClickNumberBtn} disabled={true}>
      <div className={questionNumber === number ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > number ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>{questionNumber > number ? <FiCheck size={20} className={`${s.faIcon} `} /> : number}</div>
    </button>
  )
})
