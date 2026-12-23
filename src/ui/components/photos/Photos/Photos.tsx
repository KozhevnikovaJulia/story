import React from "react"
import s from "./Photos.module.css"
import pic5 from "../../../../assets/images/pic5.png"
import littleGirl from "../../../../assets/images/littleGirl.png"
import pic6 from "../../../../assets/images/pic6.png"
import woman2 from "../../../../assets/images/woman2.png"
import woman from "../../../../assets/images/woman.png"
import boy2 from "../../../../assets/images/boy2.png"
import man from "../../../../assets/images/man.png"

export const Photos = React.memo(() => {
  return (
    <div className={s.wrapper}>
      <div className={s.column}>
        <div className={`${s.photo} ${s.long}`}>
          <img className={s.img} src={boy2} alt={"png"}></img>
        </div>
        <div className={`${s.photo}`}></div>
        <div className={`${s.photo}`}></div>
      </div>

      <div className={s.column}>
        <div className={`${s.photo}`}>
          <img className={s.img} src={pic6} alt={"png"}></img>
        </div>
        <div className={`${s.photo} ${s.long}`}></div>
        <div className={`${s.photo}`}></div>
      </div>

      <div className={s.column}>
        <div className={`${s.photo}`}>
          <img className={s.img} src={pic5} alt={"png"}></img>
        </div>
        <div className={`${s.photo}`}>
          <img className={s.img} src={woman} alt={"png"}></img>
        </div>
        <div className={`${s.photo} ${s.long}`}></div>
      </div>

      <div className={s.column}>
        <div className={`${s.photo} ${s.long}`}>
          <img className={s.img} src={littleGirl} alt={"png"}></img>
        </div>
        <div className={`${s.photo} `}>
          <img className={s.img} src={woman2} alt={"png"}></img>
        </div>
        <div className={`${s.photo}`}>
          <img className={s.img} src={man} alt={"png"}></img>
        </div>
      </div>
    </div>
  )
})
