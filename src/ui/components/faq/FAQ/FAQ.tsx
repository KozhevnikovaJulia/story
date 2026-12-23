import React, { useEffect, useState } from "react"
import s from "./FAQ.module.css"
import { faq } from "../../../../assets/data/data"
import { Accordion } from "../../common/Accordion/Accordion"

export const FAQ = React.memo(() => {
  return (
    <div className={s.wrapper}>
      {faq.map((i: any) => {
        return (
          <Accordion title={i.q}>
            <div>{i.a}</div>
          </Accordion>
        )
      })}
    </div>
  )
})
