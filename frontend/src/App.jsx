import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import LandingPage from "./components/landing/LandingPage.jsx";



function App() {
    const isOAuthCallback = new URLSearchParams(
        window.location.search
    ).has("oauth");

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        isOAuthCallback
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