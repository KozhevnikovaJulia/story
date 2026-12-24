import React from "react"
import s from "./Process.module.css"
import pic6 from "../../../../assets/images/pic6.png"
import { QButton } from "../../common/QButton/QButton"
import { PiArrowArcLeftBold } from "react-icons/pi"
import { useMediaQuery } from "../../../../hooks/useMediaQuery"

export const Process = React.memo(() => {
  const isMobile = useMediaQuery("(max-width: 1450px)")
  return (
    <div className={s.wrapper}>
      <div className={isMobile ? s.item : `${s.item} ${s.up}`}>
        <img className={s.img} src={pic6} alt={"png"}></img>
        <div className={s.wrap}>
          <QButton number={1} questionNumber={1} />
          <div className={s.text}>Заполните короткую анкету</div>
        </div>
      </div>

      {!isMobile && <PiArrowArcLeftBold size={60} className={`${s.icon} ${s.rotate} ${s.down}`} />}

      <div className={isMobile ? s.item : `${s.item} ${s.down}`}>
        <img className={s.img} src={pic6} alt={"png"}></img>
        <div className={s.wrap}>
          <QButton number={2} questionNumber={2} />
          <div className={s.text}>Загрузите фото ребенка</div>
        </div>
      </div>

      {!isMobile && <PiArrowArcLeftBold size={60} className={`${s.icon} ${s.rotate2}`} />}

      <div className={isMobile ? s.item : `${s.item} ${s.up}`}>
        <img className={s.img} src={pic6} alt={"png"}></img>
        <div className={s.wrap}>
          <QButton number={3} questionNumber={3} />
          <div className={s.text}>Получите уникальную сказку</div>
        </div>
      </div>

      {!isMobile && <PiArrowArcLeftBold size={60} className={`${s.icon} ${s.rotate} ${s.down}`} />}

      <div className={isMobile ? s.item : `${s.item} ${s.down}`}>
        <img className={s.img} src={pic6} alt={"png"}></img>
        <div className={s.wrap}>
          <QButton number={4} questionNumber={4} />
          <div className={s.text}>Закажите печатную версию, если понравится</div>
        </div>
      </div>
    </div>
  )
})
