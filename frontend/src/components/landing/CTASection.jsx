function CTASection() {
    return (
        <section className="landing-cta">
            <div className="cta-content">
                <span className="cta-badge">
                    ✨ Take Control of Your Inbox
                </span>

                <h2>
                    Ready for a
                    <span> Cleaner Inbox?</span>
                </h2>

                <p>
                    Start organizing your emails intelligently.
                    Connect your Gmail account and experience smarter
                    email management with ClearMail.
                </p>

                <a href="/api/auth/google" className="cta-button">
                    Connect Gmail →
                </a>

                <div className="cta-security">
                    🔒 Secure Google Authentication
                </div>
            </div>
        </section>
    );
}

export default CTASection;