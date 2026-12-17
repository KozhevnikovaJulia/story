import React, { useEffect, useRef, useState } from "react"
import s from "./QuestionPage.module.css"
import { Header } from "../../components/Header/Header"
import { questionnaire } from "../../../assets/data/data"
import { useAppStore } from "../../../store/app.store"
import { useNavigate } from "react-router-dom"
import { FiChevronLeft } from "react-icons/fi"
import { AnswerOptionCard } from "../../components/answerOptions/AnswerOptionCard/AnswerOptionCard "
import { ImgButton } from "../../components/common/ImgButton/ImgButton"

export const QuestionPage = React.memo(() => {
  const navigate = useNavigate()
  const { questionNumber, setQuestionNumber, answers, setAnswers } = useAppStore()
  const currentQuestionnaire = questionnaire.find(item => item.questionNumber === questionNumber)

  const onClickNumberBtn = (number: number) => {
    setQuestionNumber(number)
  }
  const onClickBack = () => {
    if (questionNumber === 2) {
      navigate(`/`)
    } else {
      setQuestionNumber(questionNumber - 1)
    }
  }
  const onClickStartOver = () => {
    setAnswers([
      { questionNumber: 1, answer: "" },
      { questionNumber: 2, answer: "" },
      { questionNumber: 3, answer: "" },
      { questionNumber: 4, answer: "" },
      { questionNumber: 5, answer: "" },
      { questionNumber: 6, answer: "" },
      { questionNumber: 7, answer: "" },
      { questionNumber: 8, answer: "" },
      { questionNumber: 9, answer: "" },
      { questionNumber: 10, answer: "" },
    ])
    navigate(`/`)
  }

  const onClickAnswerOptionCard = (option: string, qNumber: number) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = option
      return item.questionNumber === qNumber ? selectItem : item
    })
    setAnswers(newAnswers)
    qNumber !== 10 && setQuestionNumber(qNumber + 1)
  }

  const isOptionSelected = answers.find(item => item.questionNumber === questionNumber)?.answer === "" ? false : true
  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.content}>
        <div className={s.titleBlock}>
          <div className={s.bigTitle}>{currentQuestionnaire?.question}</div>
          <div className={s.title}>{currentQuestionnaire?.text}</div>
        </div>
        <div className={s.card}>
          <div className={s.titleBlock}>
            <div className={s.text}>{currentQuestionnaire?.action}</div>
          </div>
          <div className={s.answerOptions}>
            {currentQuestionnaire?.answerOptions?.map(item => {
              return (
                <div
                  onClick={() => {
                    onClickAnswerOptionCard(item.option, questionNumber)
                  }}
                >
                  <AnswerOptionCard answerOption={item} />
                </div>
              )
            })}
          </div>

          <div className={s.qBtns}>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(1)
              }}
            >
              <div className={questionNumber === 1 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 1 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>1</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(2)
              }}
            >
              <div className={questionNumber === 2 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 2 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>2</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(3)
              }}
            >
              <div className={questionNumber === 3 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 3 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>3</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(4)
              }}
            >
              <div className={questionNumber === 4 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 4 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>4</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(5)
              }}
            >
              <div className={questionNumber === 5 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 5 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>5</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(6)
              }}
            >
              <div className={questionNumber === 6 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 6 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>6</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(7)
              }}
            >
              <div className={questionNumber === 7 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 7 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>7</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(7)
              }}
            >
              <div className={questionNumber === 8 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 8 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>8</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(9)
              }}
            >
              <div className={questionNumber === 9 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 9 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>9</div>
            </ImgButton>
            <ImgButton
              isDisabled={true}
              onClick={() => {
                onClickNumberBtn(10)
              }}
            >
              <div className={questionNumber === 10 ? `${s.btnNumberContent} ${s.currentNumber}` : questionNumber > 10 ? `${s.btnNumberContent} ${s.answeredNumber}` : s.btnNumberContent}>10</div>
            </ImgButton>
          </div>

          <div className={s.titleBlock}>
            <div className={s.title}>Ваша сказка почти готова</div>
            <div className={s.text}>Ещё 9 вопросов — и мы создадим уникальную историю для вашего ребёнка</div>
          </div>
        </div>

        <div className={s.btns}>
          <ImgButton isDisabled={false} onClick={onClickBack}>
            <div className={s.btnContent}>
              <FiChevronLeft size={30} className={`${s.faIcon} `} />
              <span>Назад</span>
            </div>
          </ImgButton>
          <ImgButton isDisabled={false} onClick={onClickStartOver}>
            <div className={s.btnContent}>
              <span>Начать сначала</span>
            </div>
          </ImgButton>
        </div>
      </div>
    </div>
  )
})
