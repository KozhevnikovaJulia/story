import React, { useEffect, useState } from "react"
import s from "./ExampleCard.module.css"
import { useLocation, useNavigate } from "react-router-dom"
import logo from "../../../assets/images/book.jpg"
import { ExampleType } from "../../../../types/types"
import pic1 from "../../../../assets/images/pic1.webp"
import pic2 from "../../../../assets/images/pic2.webp"
import pic3 from "../../../../assets/images/pic3.webp"
import pic4 from "../../../../assets/images/pic4.webp"

type PropsType = {
  example: ExampleType
}

export const ExampleCard = React.memo(({ example }: PropsType) => {
  const navigate = useNavigate()
  const flags: Record<string, string> = {
    pic1,
    pic2,
    pic3,
    pic4,
  }

  return (
    <div className={s.wrapper}>
      <div className={s.card}>
        <img className={s.img} src={flags[example.img]} alt={"png"}></img>
        <div className={s.text}>{example.discr}</div>
      </div>
    </div>
  )
})
