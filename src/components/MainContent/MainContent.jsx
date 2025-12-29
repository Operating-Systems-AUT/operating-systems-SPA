import "./MainContent.css"
import { Routes, Route } from "react-router-dom"
import Home from "../Home/Home.jsx"

export default function MainContent() {
    return (
        <main className="main">
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route path="/projects" element={ <Home /> } />
                <Route path="/assignments" element={ <Home /> } />
                <Route path="/slides" element={ <Home /> } />
                <Route path="/team" element={ <Home /> } />
                <Route path="/contact" element={ <Home /> } />
            </Routes>
        </main>
    )
}