function Footer() {
    return (
        <footer className="landing-footer">
            <div className="footer-content">

                <div className="footer-brand">
                    <h2>
                        Clear<span>Mail</span>
                    </h2>

                    <p>
                        Smarter email management powered by AI.
                        Organize your inbox and stay in control
                        of your digital space.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Explore</h3>

                    <a href="#features">Features</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#top">Back to Top ↑</a>
                </div>

                <div className="footer-links">
                    <h3>Get Started</h3>

                    <a href="/api/auth/google">Connect Gmail</a>
                    <a href="/dashboard">Dashboard</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} ClearMail. All rights reserved.</p>

                <span>🔒 Secure Google Authentication</span>
            </div>
        </footer>
    );
}

export default Footer;