import "./App.css"


import MainContent from "../MainContent/MainContent.jsx"
import Navigation from "../Navigation/Navigation.jsx"

import { useState } from "react"

export default function App() {
  let [activeRoute , setActiveRoute] = useState("/")
  

  return (
      <div className="container">
        <MainContent />
        <Navigation  activeRoute={activeRoute} setActiveRoute={setActiveRoute}  />
      </div>
  )
}