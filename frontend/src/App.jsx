import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import LandingPage from "./components/landing/LandingPage.jsx";

function App() {
    const isOAuthCallback = new URLSearchParams(
        window.location.search
    ).has("oauth");

    const hasSession = Boolean(
        sessionStorage.getItem("clearmail_token")
    );

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        isOAuthCallback || hasSession
                            ? <Dashboard />
                            : <LandingPage />
                    }
                />

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;