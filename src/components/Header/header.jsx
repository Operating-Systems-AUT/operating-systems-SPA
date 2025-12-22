import "./header.css"
import { FaCat } from "react-icons/fa";

export default function Header() {
    
    return (
        <header className="header">
            <ul className="header-list">
                <li>
                    <FaCat id="main-logo" />
                    <span>AmirKabir</span>
                </li>
            </ul>
        </header>
    );
}