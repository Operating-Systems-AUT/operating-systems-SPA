import "./Resources.css"
import Chapters from "../Chapters/Chapters.jsx"

export default function Resources({chapters}) {
    return(
        <div className="resources-container" >
            <h2>Resources</h2>
            <Chapters chapters={chapters} />
        </div>
    )
}