import { useEffect, useRef, useState } from "react";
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
                    chapters.map((chapter) => <Chapter key={chapter.id} chapterNumber={chapter.number} chapterName={chapter.name} chapterSlides={chapter.slides} chapterAssignments={chapter.assignments} chapterAttachments={chapter.attachments} /> )
                }

        </div>
    )
}


function Chapter({chapterNumber , chapterName  , chapterSlides , chapterAssignments , chapterAttachments}) {
    const [isCollapsed , setIsCollapsed] = useState([true , true])
    const [attachmentSize , setAttachmentSize] = useState(null);

    useEffect( () => {
        getFileSize(chapterAttachments).then(setAttachmentSize);
    } , [chapterAttachments]);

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
                                chapterSlides.map((slide) => <Slide key={slide.id} slideName={slide.name} slideDesc={slide.desc} slideUrl={slide.url} /> )
                            }
                        </div>
                        {attachmentSize &&
                            <div className="attachments-container" onClick={() => downloadFiles(`${chapterName}-attachment` , chapterAttachments) } >
                                <button>Attachments ({formatBytes(attachmentSize)}) <IoDocumentAttach/></button>
                            </div>
                        }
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
                            chapterAssignments.map((assignment) => <Assignment key={assignment.id} assignmentName={assignment.name} assignmentRepo={assignment.repo} />)
                        }
                    </div>
                }
            </div>

        </div>
    )
}


function Slide({slideName , slideDesc , slideUrl}) {
    const [size , setSize] = useState(null);

    useEffect( () => {
        getFileSize(slideUrl).then(setSize);
    } , [slideUrl]);


    return (
        <div className="slide-container">
            <p className="slide-name">{slideName}</p>
            <span className="slide-size" >{formatBytes(size)}</span>
            <span className="slide-desc" >{slideDesc}</span>
            <button className="slide-download-btn" onClick={() => downloadFiles(slideName , slideUrl)} >
                <span>Download </span>
                <FaDownload />
            </button>
        </div>
    ) 
}


function Assignment({assignmentName , assignmentRepo }) {
    function goToAssignmentRepo() {
        if(assignmentRepo) window.open(assignmentRepo, "_blank", "noopener,noreferrer");
    }

    return(
        <div className="assignment-container">
            <p className="assignment-name">{assignmentName}</p>
            <button className="assignment-repo" onClick={goToAssignmentRepo} >
                <span>Repository</span>
                <FaGithub />
            </button>
        </div>
    )
}


function downloadFiles(name , url) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click()
    document.body.removeChild(a);
}

async function getFileSize(url) {
    const res = await fetch(url , {method: "HEAD"});
    if (!res.ok) return null;
    const length = res.headers.get("content-length");
    return length ? Number(length) : null;
}


function formatBytes(bytes) {
  if (!bytes) return "";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return `${bytes.toFixed(1)} ${units[i]}`;
}
