import React, { useEffect, useState } from "react"
import s from "./AnswerOptionCard.module.css"
import { useLocation, useNavigate } from "react-router-dom"
import logo from "../../../assets/images/book.jpg"
import { AnswerOptionType, ExampleType } from "../../../../types/types"
import pic1 from "../../../../assets/images/pic1.webp"
import pic2 from "../../../../assets/images/pic2.webp"
import pic3 from "../../../../assets/images/pic3.webp"
import pic4 from "../../../../assets/images/pic4.webp"
import { useAppStore } from "../../../../store/app.store"

type PropsType = {
  answerOption: AnswerOptionType
}

export const AnswerOptionCard = React.memo(({ answerOption }: PropsType) => {
  const { questionNumber, answers } = useAppStore()
  const navigate = useNavigate()
  const flags: Record<string, string> = {
    pic1,
    pic2,
    pic3,
    pic4,
  }
  const isCurrentOptionSelected = answers.find(item => item.questionNumber === questionNumber)?.answer === answerOption.option ? true : false
  return (
    <div className={s.wrapper}>
      <div className={isCurrentOptionSelected ? `${s.card} ${s.isSelected}` : s.card}>
        {/* <img className={s.img} src={flags[example.img]} alt={"png"}></img> */}
        <div className={s.text}>{answerOption.option}</div>
      </div>
    </div>
  )
})
