import React, { useEffect, useState } from "react"
import s from "./AnswerOptionCard.module.css"
import { useNavigate } from "react-router-dom"
import { AnswerOptionType } from "../../../../types/types"
import boy from "../../../../assets/images/boy.png"
import girl from "../../../../assets/images/girl.png"
import girl2 from "../../../../assets/images/girl2.png"
import boy2 from "../../../../assets/images/boy2.png"
import bigChild from "../../../../assets/images/bigChild.png"
import teen from "../../../../assets/images/teen.png"
import woman from "../../../../assets/images/woman2.png"
import brownEye from "../../../../assets/images/brownEye.png"
import blueEye from "../../../../assets/images/blueEye.png"
import greenEye from "../../../../assets/images/greenEye.png"
import greyEye from "../../../../assets/images/greyEye.png"
import colorEye from "../../../../assets/images/colorEye.png"
import wand from "../../../../assets/images/wand.png"
import heart from "../../../../assets/images/heart.png"
import shield from "../../../../assets/images/shield.png"

import { useAppStore } from "../../../../store/app.store"

type PropsType = {
  answerOption: AnswerOptionType
}

export const AnswerOptionCard = React.memo(({ answerOption }: PropsType) => {
  const { questionNumber, answers } = useAppStore()
  const navigate = useNavigate()
  const flags: Record<string, string> = {
    boy,
    girl,
    girl2,
    boy2,
    bigChild,
    teen,
    woman,
    brownEye,
    blueEye,
    greenEye,
    greyEye,
    colorEye,
    shield,
    heart,
    wand,
  }
  const isCurrentOptionSelected = answers.find(item => item.questionNumber === questionNumber)?.answer === answerOption.option ? true : false
  return (
    <div className={s.wrapper}>
      <div className={isCurrentOptionSelected ? `${s.card} ${s.isSelected}` : s.card}>
        <img className={s.img} src={flags[answerOption.img]} alt={"png"}></img>
        <div className={s.text}>{answerOption.option}</div>
      </div>
    </div>
  )
})
