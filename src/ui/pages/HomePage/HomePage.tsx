import React, { useEffect, useRef, useState } from "react"
import { HiOutlineArrowRight } from "react-icons/hi"
import { FiCheck } from "react-icons/fi"
import s from "./HomePage.module.css"
import video from "../../../assets/images/video-demo-3.mp4"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { Header } from "../../components/Header/Header"
import { reviews, examples, questionnaire } from "../../../assets/data/data"
import { ReviewCard } from "../../components/review/ReviewCard/ReviewCard"
import { ExampleCard } from "../../components/example/ExampleCard/ExampleCard"
import { AnswerOptionCard } from "../../components/answerOptions/AnswerOptionCard/AnswerOptionCard "
import { useAppStore } from "../../../store/app.store"
import { useNavigate } from "react-router-dom"

export const HomePage = React.memo(() => {
  const { answers, setAnswers, setQuestionNumber } = useAppStore()
  const navigate = useNavigate()
  const onClickCreateStory = () => {}

  const onClickAnswerOptionCard = (option: string, qNumber: number) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = option
      return item.questionNumber === qNumber ? selectItem : item
    })
    setAnswers(newAnswers)
    setQuestionNumber(2)
    navigate("/questionnaire")
  }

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

        <div className={`${s.block} ${s.reviewsBlock}`}>
          {reviews.map(item => {
            return <ReviewCard review={item} />
          })}
        </div>

        <div className={s.questionnaireBlock}>
          <div className={s.titleBlock}>
            <div className={s.bigTitle}>{questionnaire[0].question}</div>
            {questionnaire[0]?.footnotes && (
              <div className={s.footnotes}>
                {questionnaire[0]?.footnotes?.map(item => {
                  return (
                    <div className={s.footnote}>
                      <FiCheck size={20} className={`${s.icon} `} />
                      {item}
                    </div>
                  )
                })}
              </div>
            )}

            <div className={s.title}>{questionnaire[0].action}</div>
            <div className={s.answerOptions}>
              {questionnaire[0].answerOptions?.slice(0, 3).map(item => {
                return (
                  <div
                    onClick={() => {
                      onClickAnswerOptionCard(item.option, 1)
                    }}
                  >
                    <AnswerOptionCard answerOption={item} />
                  </div>
                )
              })}
            </div>
            <div className={s.answerOptions2}>
              {questionnaire[0].answerOptions?.slice(-2).map(item => {
                return (
                  <div
                    onClick={() => {
                      onClickAnswerOptionCard(item.option, 1)
                    }}
                  >
                    <AnswerOptionCard answerOption={item} />
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className={`${s.block} ${s.examplesBlock}`}>
          <div className={s.titleBlock}>
            <div className={s.bigTitle}>Примеры сказок</div>
            <div className={s.title}>Посмотрите книги наших маленьких героев</div>
          </div>

          <div className={s.row}>
            {examples.map(item => {
              return <ExampleCard example={item} />
            })}
          </div>
        </div>
      </div>
    </div>
  )
})
