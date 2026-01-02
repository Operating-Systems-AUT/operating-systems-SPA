import "./Projects.css"

import Project from "../Project/Project.jsx"

export default function Projects({projects}) {
    
    return (
        <div className="projects-container">
            <h2>Projects</h2>
            {
                projects.map((project) => <Project projectName={project.name} projectStack={project.stack} projectRepo={project.repo} liveDemo={project.liveDemo} projectPhases={project.phases} />)
            }
        </div>
    )
}