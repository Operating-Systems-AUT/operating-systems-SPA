import "./Team.css"
import { FaRegGrinWink } from "react-icons/fa";

import Members from "../Members/Members.jsx";

import { members } from "../../data/members.js";

export default function Team() {
    return (
        <div className="team-container">
            <div className="team-header">
                <h3>Meet the <span>team</span></h3>
                <p>doing it for the love of the game <span> and recommendation letters ofc <FaRegGrinWink /> </span>  </p>
            </div>
            <Members members={members} />
        </div>
    )
}