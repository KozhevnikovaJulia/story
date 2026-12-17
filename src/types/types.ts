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
  answerOptions: Array<AnswerOptionType>
  isTextInput?: boolean
  isTextArea?: boolean
  hints?: Array<string>
  canSkip: boolean
  uploadingPhoto?: boolean
}
export type AnswerOptionType = {
  img: string
  option: string
}
export type AnswerType = {
  questionNumber: number
  answer: string
}
