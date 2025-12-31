import "./MainContent.css"
import { Routes, Route } from "react-router-dom"
import Home from "../Home/Home.jsx"
import Projects from "../Projects/Projects.jsx"

export default function MainContent() {
    return (
        <main className="main">
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route path="/projects" element={ <Projects projects={[{name: "XV6 operating system" , stack: ["C" , "MAKE" , "React js", " Redux"] , repo: "https://github.com/" , liveDemo: null , phases: [{name: "console" , date: "2026/10/3" , repo: null} , {name: "schedule" , date: "2026/11/13" , repo: null} , {name: "console" , date: "2026/12/21" , repo: "https://github.com/" } , {name: "console" , date: "2026/12/29" , repo: null}] } ]} /> } />
                <Route path="/assignments" element={ <Home /> } />
                <Route path="/slides" element={ <Home /> } />
                <Route path="/team" element={ <Home /> } />
                <Route path="/contact" element={ <Home /> } />
            </Routes>
        </main>
    )
}