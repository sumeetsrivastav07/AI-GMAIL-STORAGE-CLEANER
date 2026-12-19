function Hero() {
    return (
        <section className="landing-hero">
            <div className="hero-content">
                <span className="hero-badge">
                    ✨ AI-Powered Email Management
                </span>

                <h1>
                    Take Control of Your
                    <span> Inbox.</span>
                </h1>

                <p>
                    ClearMail uses AI to organize your emails,
                    identify unnecessary messages, and help you
                    clean your inbox smarter and faster.
                </p>

                <div className="hero-actions">
                    <a href="/api/auth/google" className="hero-primary-btn">
                        Connect Gmail →
                    </a>

                    <a href="#how-it-works" className="hero-secondary-btn">
                        See How It Works
                    </a>
                </div>

                <div className="hero-trust">
                    🔒 Secure Google Authentication
                </div>
            </div>

            <div className="hero-visual">
                <div className="hero-card">
                    <div className="hero-card-header">
                        <span>Inbox Overview</span>
                        <span>✉️</span>
                    </div>

                    <div className="hero-stat">
                        <h2>Smart Inbox</h2>
                        <p>Your emails, intelligently organized.</p>
                    </div>

                    <div className="hero-category">
                        <span>📢 Promotions</span>
                        <strong>Organized</strong>
                    </div>

                    <div className="hero-category">
                        <span>📰 Newsletters</span>
                        <strong>Organized</strong>
                    </div>

                    <div className="hero-category">
                        <span>⭐ Important</span>
                        <strong>Protected</strong>
                    </div>

                    <div className="hero-card-footer">
                        Powered by AI Classification
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;