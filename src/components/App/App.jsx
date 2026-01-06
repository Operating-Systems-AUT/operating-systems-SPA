import "./App.css"


import MainContent from "../MainContent/MainContent.jsx"
import Navigation from "../Navigation/Navigation.jsx"

import { useState } from "react"
import { useLocation } from "react-router-dom"

export default function App() {
  const location = useLocation();
  let [activeRoute , setActiveRoute] = useState(location.pathname)

  return (
      <div className="container">
        <MainContent />
        <Navigation  activeRoute={activeRoute} setActiveRoute={setActiveRoute}  />
      </div>
  )
}