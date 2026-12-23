import React, { useEffect, useState } from "react"
import s from "./ReviewCard.module.css"
import { useLocation, useNavigate } from "react-router-dom"
import logo from "../../../assets/images/book.jpg"
import { ReviewType } from "../../../../types/types"
import v1 from "../../../../assets/images/video-demo-3.mp4"
import v2 from "../../../../assets/images/video-demo-3.mp4"
import v3 from "../../../../assets/images/video-demo-3.mp4"
import v4 from "../../../../assets/images/video-demo-3.mp4"

type PropsType = {
  review: ReviewType
}

export const ReviewCard = React.memo(({ review }: PropsType) => {
  const navigate = useNavigate()
  const flags: Record<string, string> = {
    v1,
    v2,
    v3,
    v4,
  }

  return (
    <div className={s.wrapper}>
      <div className={s.card}>
        <div className={s.video}>
          <video autoPlay muted loop playsInline src="img/creators/blogger-kristitheone-avatar.mp4" onError={e => console.error("video error", e.currentTarget.error)} onLoadedData={() => console.log("video loaded")}></video>
        </div>
        <div className={s.text}>{review.author}</div>
      </div>
    </div>
  )
})
