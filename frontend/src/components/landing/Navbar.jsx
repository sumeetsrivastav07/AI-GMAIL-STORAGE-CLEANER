import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="landing-navbar">
            <Link to="/" className="landing-logo">
                Clear<span>Mail</span>
            </Link>

            <div className="landing-nav-links">
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
            </div>

            <Link to="/dashboard" className="landing-login-btn">
                Login
            </Link>
        </nav>
    );
}

export default Navbar;