function Features() {
    const features = [
        {
            icon: "🤖",
            title: "AI Email Classification",
            description:
                "Automatically categorize emails into meaningful categories using AI."
        },
        {
            icon: "🧹",
            title: "Smart Inbox Cleanup",
            description:
                "Identify unnecessary emails and clean your inbox more efficiently."
        },
        {
            icon: "🛡️",
            title: "Important Email Protection",
            description:
                "Protect important emails and prevent accidental deletion."
        },
        {
            icon: "📊",
            title: "Cleanup Activity Tracking",
            description:
                "Track your cleanup history and understand your inbox activity."
        }
    ];

    return (
        <section className="landing-features" id="features">
            <div className="features-heading">
                <span>FEATURES</span>

                <h2>
                    Everything You Need for a
                    <span> Cleaner Inbox</span>
                </h2>

                <p>
                    Powerful tools to organize, manage and clean
                    your Gmail inbox intelligently.
                </p>
            </div>

            <div className="features-grid">
                {features.map((feature, index) => (
                    <div className="feature-card" key={index}>
                        <div className="feature-icon">
                            {feature.icon}
                        </div>

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Features;