import React, { useEffect, useRef, useState } from "react"
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi"
import s from "./HomePage.module.css"
import video from "../../../assets/images/video-demo-3.mp4"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { Header } from "../../components/Header/Header"

export const HomePage = React.memo(() => {
  const onClickCreateStory = () => {}

  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.content}>
        <div className={s.startBlock}>
          <div className={s.start}>
            <div className={s.bigTitle}>
              Сказка, в которой <span className={s.colorText}>ваш ребёнок — главный герой</span>
            </div>

            <div className={s.title}>История с уникальным сюжетом, внешностью и характером вашего малыша. Он узнает себя на каждой странице — книга, которую перечитывают снова и снова</div>
            <ImgButton isDisabled={false} onClick={onClickCreateStory}>
              <div className={s.btnContent}>
                <span>Создать сказку</span>
                <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
              </div>
            </ImgButton>
          </div>
          <div className={s.video}>
            <video autoPlay muted loop playsInline>
              <source src={video} type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </div>
  )
})
