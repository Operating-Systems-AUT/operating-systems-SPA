import "./Members.css"
import temp from "../../assets/team/temp.jpg" 

import { FaLinkedin } from "react-icons/fa";
import { MdFlipCameraAndroid } from "react-icons/md";
import { useState } from "react";

export default function Members({members}) {
    return (
        <div className="members-container"> 
            {
                members.map( (member) =>  <Member memberName={member.name} memberRole={member.role} memberBio={member.bio} memberImage={member.image} memberLinkedin={member.linkedin} /> )
            }
        </div>
    )
}

function Member({memberName , memberRole , memberImage , memberBio , memberLinkedin}) {
    const [showBio , setShowBio] = useState(false)


    function goToLinkedIn() {
        if(memberLinkedin) window.open(memberLinkedin, "_blank", "noopener,noreferrer");
    }

    return (
        <div className="memeber-container">
            <div className="member-image-container">
                <img src={memberImage} alt="" />
                <div className={"member-bio " + (showBio ? "show-member-bio" : "") }  >
                    <p>{memberBio}</p>
                </div>
            </div>
            <div className="member-info">
                <p className="member-info-name">{memberName}</p>
                <p className="member-info-role">{memberRole}</p>
                <div className="member-info-links">
                    <div className="member-info-linkedin" onClick={goToLinkedIn}>
                        <FaLinkedin />
                    </div>
                    <div className="member-info-bio" onClick={() => setShowBio(!showBio)} >
                        <MdFlipCameraAndroid />
                        <span>Bio</span>
                    </div>
                </div>
            </div>
        </div>
    )
}