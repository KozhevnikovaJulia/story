export type ReviewType = {
  video: string
  author: string
}
export type ExampleType = {
  img: string
  discr: string
}
export type QuestionnaireType = {
  questionNumber: number
  question: string
  text: string
  action: string
  answerOptions?: Array<AnswerOptionType>
  isTextInput?: boolean
  isTextInputEmail?: boolean
  isTextArea?: boolean
  isTextAreaConclusion?: boolean
  footnotes?: Array<string>
  hints?: Array<AnswerOptionType>
  canSkip: boolean
  uploadingPhoto?: boolean
}
export type AnswerOptionType = {
  img: string
  option: string
  sex?: string
}
export type AnswerType = {
  questionNumber: number
  answer: string
}
export type PhotoStateType = {
  id: string | null
  url: string | null
}
