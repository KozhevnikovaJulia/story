import React, { useEffect, useState } from "react"
import "./App.css"
import { WomenPage } from "./ui/pages/WomenPage/WomenPage"
import { Navigate, Route, Routes } from "react-router-dom"
export const App = React.memo(() => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<WomenPage />} />
        <Route path={"*"} element={<Navigate replace to="/" />} />
      </Routes>
    </div>
  )
})
