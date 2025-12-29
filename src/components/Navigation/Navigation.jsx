import "./Navigation.css"
import { FaCat } from "react-icons/fa";
import { useNavigate } from "react-router-dom"

export default function Navigation({activeRoute , setActiveRoute}) {
    const navigate = useNavigate()

    function changeRoute(path) {
        navigate(path)
        setActiveRoute(path)
        console.log(path);
        
    }

    return (
        <nav className="navigation">
            <div className="navigation-bar">
                <div className="navigation-logo-container">
                    <FaCat />
                </div>
                <ul className="navigation-list" >
                    <li className={activeRoute === "/" ? "active-nav" : ""} onClick={() => changeRoute("/")} > Home</li>
                    <li className={activeRoute === "/projects" ? "active-nav" : ""} onClick={() => changeRoute("/projects")} > Projects</li>
                    <li className={activeRoute === "/assignments" ? "active-nav" : ""} onClick={() => changeRoute("/assignments")} > Assignments</li>
                    <li className={activeRoute === "/slides" ? "active-nav" : ""} onClick={() => changeRoute("/slides")} > Slides</li>
                    <li className={activeRoute === "/team" ? "active-nav" : ""} onClick={() => changeRoute("/team")} > Team</li>
                    <li className={activeRoute === "/contact" ? "active-nav" : ""} onClick={() => changeRoute("/contact")} > Contant us</li>
                </ul>
            </div>
        </nav>
    )
}