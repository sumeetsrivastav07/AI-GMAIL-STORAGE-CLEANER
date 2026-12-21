function HowItWorks() {
    const steps = [
        {
            number: "01",
            icon: "🔗",
            title: "Connect Gmail",
            description:
                "Securely connect your Google account using Google OAuth authentication."
        },
        {
            number: "02",
            icon: "🤖",
            title: "Analyze Your Emails",
            description:
                "ClearMail analyzes your emails and classifies them into meaningful categories."
        },
        {
            number: "03",
            icon: "🧹",
            title: "Clean Your Inbox",
            description:
                "Review cleanup recommendations and remove unwanted emails while protecting important ones."
        }
    ];

    return (
        <section className="how-it-works" id="how-it-works">
            <div className="how-heading">
                <span>HOW IT WORKS</span>

                <h2>
                    A Cleaner Inbox in
                    <span> 3 Simple Steps</span>
                </h2>

                <p>
                    Getting your inbox organized has never been easier.
                </p>
            </div>

            <div className="steps-container">
                {steps.map((step) => (
                    <div className="step-card" key={step.number}>
                        <div className="step-number">
                            {step.number}
                        </div>

                        <div className="step-icon">
                            {step.icon}
                        </div>

                        <h3>{step.title}</h3>

                        <p>{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default HowItWorks;