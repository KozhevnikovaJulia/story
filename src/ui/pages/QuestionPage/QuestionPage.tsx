import React, { useEffect, useRef, useState } from "react"
import s from "./QuestionPage.module.css"
import { Header } from "../../components/Header/Header"
import { questionnaire } from "../../../assets/data/data"
import { useAppStore } from "../../../store/app.store"
import { useNavigate } from "react-router-dom"
import { FiChevronLeft, FiCheck } from "react-icons/fi"
import { HiOutlineArrowRight } from "react-icons/hi"
import { AnswerOptionCard } from "../../components/answerOptions/AnswerOptionCard/AnswerOptionCard "
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { QButton } from "../../components/common/QButton/QButton"
import { InputText } from "../../components/common/InputText/InputText"
import { ImageDropzone } from "../../components/dropzone/ImageDropzone/ImageDropzone"
import anime from "../../../assets/images/anime.png"
import pixar from "../../../assets/images/pixar.png"
import newYear from "../../../assets/images/newYear.png"
import sovet from "../../../assets/images/sovet.png"
import pencil from "../../../assets/images/pencil.png"
import real from "../../../assets/images/real.png"
import lion from "../../../assets/images/lion.png"
import ok from "../../../assets/images/ok.png"
import sand from "../../../assets/images/sand.png"
import uni from "../../../assets/images/uni.png"
import rocket from "../../../assets/images/rocket.png"
import balet from "../../../assets/images/balet.png"
import anim from "../../../assets/images/anim.png"
import crown from "../../../assets/images/crown.png"
import dance from "../../../assets/images/dance.png"
import fairy from "../../../assets/images/fairy.png"
import draw from "../../../assets/images/draw.png"
import magic from "../../../assets/images/magic.png"
import book from "../../../assets/images/book2.png"
import ball from "../../../assets/images/ball.png"
import robot from "../../../assets/images/robot.png"
import shield from "../../../assets/images/shield.png"
import dino from "../../../assets/images/dino.png"
import palm from "../../../assets/images/palm.png"
import lego from "../../../assets/images/lego.png"
import sun from "../../../assets/images/sun.png"
import pirat from "../../../assets/images/pirat.png"
import dragon from "../../../assets/images/dragon.png"
import car from "../../../assets/images/car.png"
import puzzles from "../../../assets/images/puzzles.png"
import heart from "../../../assets/images/heart.png"
import gif from "../../../assets/images/gif.png"
import friend from "../../../assets/images/friend.png"
import mist from "../../../assets/images/mist.png"

import { AnswerOptionType } from "../../../types/types"
import { useMediaQuery } from "../../../hooks/useMediaQuery"

export const QuestionPage = React.memo(() => {
  const navigate = useNavigate()
  const flags: Record<string, string> = {
    uni,
    rocket,
    balet,
    anim,
    crown,
    dance,
    fairy,
    draw,
    magic,
    book,
    ball,
    robot,
    shield,
    dino,
    sun,
    puzzles,
    heart,
    palm,
    lego,
    pirat,
    car,
    dragon,
    gif,
    friend,
    mist,
    anime,
    pixar,
    newYear,
    sovet,
    pencil,
    real,
    lion,
    ok,
    sand,
  }

  const { questionNumber, setQuestionNumber, answers, setAnswers } = useAppStore()
  const currentQuestionnaire = questionnaire.find(item => item.questionNumber === questionNumber)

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

  const onChangeChildName = (value: string) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = value
      return item.questionNumber === 4 ? selectItem : item
    })
    setAnswers(newAnswers)
  }
  const onChangeChildHobby = (value: string) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = value
      return item.questionNumber === 5 ? selectItem : item
    })
    setAnswers(newAnswers)
  }

  const onChangeEmail = (value: string) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = value
      return item.questionNumber === 9 ? selectItem : item
    })
    setAnswers(newAnswers)
  }

  const onChangeConclusion = (value: string) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = value
      return item.questionNumber === 7 ? selectItem : item
    })
    setAnswers(newAnswers)
  }
  const onClickCanSkip = () => {
    questionNumber !== 10 && setQuestionNumber(questionNumber + 1)
  }
  const questionsRemain = 11 - questionNumber

  const onClickHint = (value: string) => {
    const newAnswers = answers.map(item => {
      const selectItem = { ...item }
      selectItem.answer = value
      return item.questionNumber === questionNumber ? selectItem : item
    })
    setAnswers(newAnswers)
  }
  const sex = answers[1].answer === "Мальчик" ? "boy" : "girl"

  const isMobile = useMediaQuery("(max-width: 800px)")
  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.content}>
        <div className={s.titleBlock}>
          <div className={s.bigTitle}>{currentQuestionnaire?.question}</div>
          <div className={s.text}>{currentQuestionnaire?.text}</div>
        </div>
        <div className={s.card}>
          <div className={s.titleBlock}>
            <div className={s.title}>{currentQuestionnaire?.action}</div>
          </div>

          {currentQuestionnaire?.footnotes && (
            <div className={s.footnotes}>
              {currentQuestionnaire?.footnotes?.map(item => {
                return (
                  <div className={s.footnote}>
                    <FiCheck size={20} className={`${s.icon} `} />
                    {item}
                  </div>
                )
              })}
            </div>
          )}

          {currentQuestionnaire?.answerOptions && (
            <div className={s.answerOptions}>
              {currentQuestionnaire?.answerOptions?.slice(0, 3).map(item => {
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
          )}
          {currentQuestionnaire?.answerOptions && (
            <div className={s.answerOptions}>
              {currentQuestionnaire?.answerOptions?.slice(3).map(item => {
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
          )}
          {currentQuestionnaire?.isTextInput && (
            <div className={s.inputWrap}>
              <InputText value={answers[3].answer} onChange={onChangeChildName} name={"childName"} widthInputText={isMobile ? "97%" : "87%"} type={"text"} placeholder={"Введите имя"} />

              <ImgButton
                isDisabled={answers[3].answer === "" ? true : false}
                onClick={() => {
                  onClickAnswerOptionCard(answers[3].answer, questionNumber)
                }}
              >
                <div className={s.btnContContent}>
                  <span>Продолжить</span>
                  <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
                </div>
              </ImgButton>
            </div>
          )}

          {currentQuestionnaire?.isTextArea && (
            <div className={s.inputWrap}>
              <InputText value={answers[4].answer} onChange={onChangeChildHobby} name={"childHobby"} widthInputText={isMobile ? "97%" : "87%"} heightInputText={"100px"} placeholder={"Расскажите о любимых хобби, привычках, страхах или мечтах"} isArea />
              <ImgButton
                isDisabled={false}
                onClick={() => {
                  onClickAnswerOptionCard(answers[4].answer, questionNumber)
                }}
              >
                <div className={s.btnContContent}>
                  <span>Продолжить</span>
                  <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
                </div>
              </ImgButton>
            </div>
          )}
          {currentQuestionnaire?.uploadingPhoto && (
            <div className={s.dropzone}>
              <ImageDropzone
                onContinue={() => {
                  questionNumber !== 10 && setQuestionNumber(questionNumber + 1)
                }}
              />
            </div>
          )}

          {currentQuestionnaire?.isTextAreaConclusion && (
            <div className={s.inputWrap}>
              <InputText value={answers[6].answer} onChange={onChangeConclusion} name={"childConclusion"} widthInputText={isMobile ? "97%" : "87%"} heightInputText={"100px"} placeholder={"Напишите, чему сказка должна научить вашего ребенка"} isArea />
              <ImgButton
                isDisabled={false}
                onClick={() => {
                  onClickAnswerOptionCard(answers[6].answer, questionNumber)
                }}
              >
                <div className={s.btnContContent}>
                  <span>Продолжить</span>
                  <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
                </div>
              </ImgButton>
            </div>
          )}
          {currentQuestionnaire?.isTextInputEmail && (
            <div className={s.inputWrap}>
              <InputText value={answers[9].answer} onChange={onChangeEmail} name={"email"} widthInputText={isMobile ? "97%" : "87%"} type={"text"} placeholder={"Введите ваш e-mail"} />
              <ImgButton
                isDisabled={false}
                onClick={() => {
                  onClickAnswerOptionCard(answers[9].answer, questionNumber)
                }}
              >
                <div className={s.btnContContent}>
                  <span>Создать сказку</span>
                  <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
                </div>
              </ImgButton>
            </div>
          )}

          {currentQuestionnaire?.hints && (
            <div className={s.hints}>
              {currentQuestionnaire?.hints
                .filter((item): item is AnswerOptionType => (item.sex !== undefined ? item.sex === sex : true))
                .map(item => {
                  return (
                    <div
                      className={s.hint}
                      onClick={() => {
                        onClickHint(item.option)
                      }}
                    >
                      <img className={s.img} src={flags[item.img]} alt={"png"}></img>
                      {item.option}
                    </div>
                  )
                })}
            </div>
          )}
          {currentQuestionnaire?.canSkip === true && (
            <div className={s.btnWrap}>
              <ImgButton isDisabled={false} onClick={onClickCanSkip}>
                <div className={s.btnContent}>
                  <span>Можно пропустить</span>
                </div>
              </ImgButton>
            </div>
          )}

          <div className={s.qBtns}>
            <QButton number={1} questionNumber={questionNumber} />
            <QButton number={2} questionNumber={questionNumber} />
            <QButton number={3} questionNumber={questionNumber} />
            <QButton number={4} questionNumber={questionNumber} />
            <QButton number={5} questionNumber={questionNumber} />
            <QButton number={6} questionNumber={questionNumber} />
            <QButton number={7} questionNumber={questionNumber} />
            <QButton number={8} questionNumber={questionNumber} />
            <QButton number={9} questionNumber={questionNumber} />
            <QButton number={10} questionNumber={questionNumber} />
          </div>

          <div className={s.titleBlock}>
            <div className={s.title}>Ваша сказка почти готова</div>
            <div className={s.text}>Ещё {questionsRemain} вопросов — и мы создадим уникальную историю для вашего ребёнка</div>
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
