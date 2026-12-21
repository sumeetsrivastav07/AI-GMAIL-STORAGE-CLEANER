import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import "./LandingPage.css";
import Features from "./Features.jsx";
import HowItWorks from "./HowItWorks.jsx";
import CTASection from "./CTASection.jsx";
import Footer from "./Footer.jsx";

function LandingPage() {
    return (
        <>
            <Navbar />
            <Hero />
            <Features/>
            <HowItWorks/>
            <CTASection/>
            <Footer/>
        </>
    );
}

export default LandingPage;