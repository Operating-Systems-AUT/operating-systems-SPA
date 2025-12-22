import "./App.css"

import Header from "../Header/header.jsx"
import MainContent from "../MainContent/MainContent.jsx"
import Navigation from "../Navigation/Navigation.jsx"

export default function App() {
  return (
      <div className="container">
        <Header />
        <MainContent />
        <Navigation />
      </div>
  )
}