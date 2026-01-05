import "./MainContent.css"
import { Routes, Route } from "react-router-dom"
import Home from "../Home/Home.jsx"
import Projects from "../Projects/Projects.jsx"
import Resources from "../Resources/Resources.jsx"
import Team from "../Team/Team.jsx"

import { projects } from "../../data/projects.js"
import { chapters } from "../../data/chapters.js"

export default function MainContent() {
    return (
        <main className="main">
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route path="/projects" element={ <Projects projects={projects} /> } />
                <Route path="/resources" element={ <Resources chapters={chapters} /> } />
                <Route path="/team" element={ <Team /> } />
                <Route path="/contact" element={ <Home /> } />
            </Routes>
        </main>
    )
}