import React, { useEffect, useState } from "react"
import s from "./Header.module.css"
import { useLocation, useNavigate } from "react-router-dom"
import logo from "../../../assets/images/book.jpg"

export const Header = React.memo(() => {
  const navigate = useNavigate()

  const onClickLogo = () => {
    navigate("/")
  }

  return (
    <div className={s.bar}>
      <div className={s.barContent}>
        <div className={s.logoBlock} onClick={onClickLogo}>
          <img src={logo} alt="logo" className={s.logo} />
          <div className={s.phone}>
            <span className={s.name}>Сказка</span> +7 (499) 380-88-00
          </div>
        </div>
      </div>
    </div>
  )
})
