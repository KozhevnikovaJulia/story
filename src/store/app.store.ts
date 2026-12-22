import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { AnswerType, PhotoStateType } from "../types/types"

type AppStateType = {
  status: string
  error: string | null
  currentPathname: string
  questionNumber: number
  answers: Array<AnswerType>
  photo: PhotoStateType

  setStatus: (value: string) => void
  setError: (value: string | null) => void
  setCurrentPathname: (value: string) => void
  setQuestionNumber: (value: number) => void
  setAnswers: (value: Array<AnswerType>) => void
  setPhoto: (value: PhotoStateType) => void
}

export const useAppStore = create<AppStateType>()(
  persist(
    set => ({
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
      photo: { id: null, url: null },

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
      setPhoto(value: PhotoStateType) {
        set({ photo: value })
      },
    }),
    {
      name: "app_story",
      storage: createJSONStorage(() => localStorage),
      partialize: state => ({
        questionNumber: state.questionNumber,
        answers: state.answers,
        photo: state.photo,
      }),
    },
  ),
)
