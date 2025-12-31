import "./Project.css"
import { useState } from "react"

export default function Project({projectName , projectStack , projectRepo , liveDemo , projectPhases}) {
    return(
        <div className="project-container">
            <ProjectInfo  projectName={projectName} projectStack={projectStack} projectRepo={projectRepo} liveDemo={liveDemo} projectPhases={projectPhases} />
            <ProjectTimeline projectPhases={projectPhases} />   
        </div>
    )
}


function ProjectInfo({projectName , projectStack , projectRepo = null , liveDemo = null}) {
    function openLink(url) {
        if(url) window.open(url, "_blank", "noopener,noreferrer");
    }
    
    return(
        <div className="project-info">
            <div className="project-info-titles">
                <h3 className="project-title">{projectName}</h3>
                {projectStack &&
                <div className="project-stack">
                    <p>Tech stack:</p>
                    <ul>
                        {
                            projectStack.map((tech) => <li>{tech}</li> )
                        }
                    </ul>
                </div>
                }
                <div className="project-links">
                    { projectRepo && 
                        <button className="project-git-repo" onClick={() => openLink(projectRepo)} >Github repository</button>
                    }
                    {liveDemo &&
                        <button className="project-live-demo" onClick={() => openLink(liveDemo) } >Live demo</button>
                    }
                </div>
            </div>
            <div className="project-info-desc">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque nobis dolore eveniet, incidunt vitae architecto quo, eaque earum voluptate in quod non numquam harum facere accusantium ducimus necessitatibus laboriosam deserunt? Est, delectus nemo ipsa similique quidem, consectetur unde, itaque odio ratione quae inventore aliquid. Esse iusto exercitationem vitae. Ducimus, quos?</p>
            </div>
        </div>
    )
}

function ProjectTimeline({projectPhases}) {
    return(
        <>
            {projectPhases && 
                <div className="project-timeline">
                {
                    projectPhases.map((phase , index) => <ProjectPhase phaseName={phase.name} phaseNumber={index + 1} phaseDate={phase.date} phaseRepo={phase.repo} /> )
                }
                </div>
            }
        </>
    )

}

function ProjectPhase({phaseName , phaseNumber , phaseDate , phaseRepo = null}) {
    const [isHovered , setIsHovered] = useState(false)

    function goToPhaseRepo() {
        if(phaseRepo) window.open(phaseRepo, "_blank", "noopener,noreferrer");
    }

    return (
        <div className="project-phase-container">
            <div className="line"></div>
            <div className="project-timeline-phase" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onClick={goToPhaseRepo} >
                {isHovered ?
                    <h6>{phaseName}</h6>
                    :
                    <h6>phase {phaseNumber}</h6>
                }
                <span>{phaseDate}</span>
            </div>
            <div className="line"></div>
        </div>
    )
}