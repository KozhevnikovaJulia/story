import React, { useEffect, useState } from "react"
import "./App.css"
import { HomePage } from "./ui/pages/HomePage/HomePage"
import { Navigate, Route, Routes } from "react-router-dom"
import { QuestionPage } from "./ui/pages/QuestionPage/QuestionPage"
export const App = React.memo(() => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/questionnaire" element={<QuestionPage />} />
        <Route path={"*"} element={<Navigate replace to="/" />} />
      </Routes>
    </div>
  )
})
