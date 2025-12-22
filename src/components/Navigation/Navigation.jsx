import "./Navigation.css"
import { FaCat } from "react-icons/fa";

export default function Navigation() {
    return (
        <nav className="navigation">
            <div className="navigation-bar">
                <div className="navigation-logo-container">
                    <FaCat />
                </div>
                <ul className="navigation-list" >
                    <li> Home</li>
                    <li> Projects</li>
                    <li> Assignments</li>
                    <li> Slides</li>
                    <li> Team</li>
                    <li> Contant us</li>
                </ul>
            </div>
        </nav>
    )
}