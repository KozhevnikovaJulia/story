import { create } from "zustand"
import { AnswerType } from "../types/types"

type AppStateType = {
  status: string
  error: string | null
  currentPathname: string
  questionNumber: number
  answers: Array<AnswerType>

  setStatus: (value: string) => void
  setError: (value: string | null) => void
  setCurrentPathname: (value: string) => void
  setQuestionNumber: (value: number) => void
  setAnswers: (value: Array<AnswerType>) => void
}

export const useAppStore = create<AppStateType>(set => ({
  status: "success",
  error: null,
  currentPathname: "/",
  questionNumber: 1,
  answers: [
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
  ],

  setStatus(value: string) {
    set({ status: value })
  },
  setError(value: string | null) {
    set({ error: value })
  },
  setCurrentPathname(value: string) {
    set({ currentPathname: value })
  },
  setQuestionNumber(value: number) {
    set({ questionNumber: value })
  },
  setAnswers(value: Array<AnswerType>) {
    set({ answers: value })
  },
}))
