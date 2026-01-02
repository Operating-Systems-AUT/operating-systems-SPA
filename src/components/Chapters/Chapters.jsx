import { useState } from "react";
import "./Chapters.css"
import { FaChevronDown } from "react-icons/fa6";
import { FaChevronUp } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { IoDocumentAttach } from "react-icons/io5";



export default function Chapters({chapters}) {
    return (
        <div className="chapters-containers"> 
                {
                    chapters.map((chapter) => <Chapter chapterNumber={chapter.number} chapterName={chapter.name} chapterSlides={chapter.slides} chapterAssignments={chapter.assignments} /> )
                }

        </div>
    )
}


function Chapter({chapterNumber , chapterName  , chapterSlides , chapterAssignments}) {
    const [isCollapsed , setIsCollapsed] = useState([true , true])

    return(
        <div className="chapter-container">
            <div className="chapter-header">
                <p>Chapter {chapterNumber}</p>
                <h4>{chapterName}</h4>
            </div>
            <div className={"chapter-slides " + (isCollapsed[0] ? "" : "chapter-slides-open") } >
                <div className="chapter-slides-header" onClick={() => setIsCollapsed([!isCollapsed[0] , isCollapsed[1]])} >
                    <p>Slides</p>
                    <button>
                        {isCollapsed[0] ?
                            <FaChevronDown />           
                        :    
                            <FaChevronUp />           
                        }
                    </button>
                </div>
                {!isCollapsed[0] &&
                    <>
                        <div className="chapter-slides-content">
                            {
                                chapterSlides.map((slide) => <Slide slideName={slide.name} slideSize={2} slideDesc={slide.desc} /> )
                            }
                        </div>
                        <div className="attachments-container">
                            <button>Attachments<IoDocumentAttach/></button>
                        </div>
                    </>
                }
            </div>
            <div className={"chapter-assignments " + (isCollapsed[1] ? "" : "chapter-assignments-open" ) } >
                <div className="chapter-assignments-header" onClick={() => setIsCollapsed([isCollapsed[0] , !isCollapsed[1]])} >
                    <p>Assignments</p>
                    <button>
                        {isCollapsed[1] ?
                            <FaChevronDown />           
                        :    
                            <FaChevronUp />           
                        }
                    </button>
                </div>
                {!isCollapsed[1] && 
                    <div className="chapter-assignments-content">
                        {
                            chapterAssignments.map((assignment) => <Assignment assignmentName={assignment.name}/>)
                        }
                    </div>
                }
            </div>

        </div>
    )
}


function Slide({slideName , slideSize , slideDesc}) {
    return (
        <div className="slide-container">
            <p className="slide-name">{slideName}</p>
            <span className="slide-size" >{slideSize}MB</span>
            <span className="slide-desc" >{slideDesc}</span>
            <button className="slide-download-btn" >
                <span>Download</span>
                <FaDownload />
            </button>
        </div>
    ) 
}


function Assignment({assignmentName}) {
    return(
        <div className="assignment-container">
            <p className="assignment-name">{assignmentName}</p>
            <button className="assignment-repo" >
                <span>Repository</span>
                <FaGithub />
            </button>
        </div>
    )
}


