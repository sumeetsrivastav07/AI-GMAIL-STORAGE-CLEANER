import { useEffect, useState } from "react";
import "../App.css";
import EmailList from "../components/EmailList.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import CategoryBreakdown from "../components/CategoryBreakdown.jsx";
import CleanupActivity from "../components/CleanupActivity.jsx";
const BACKEND_ORIGIN = "";
const TOKEN_KEY = "clearmail_token";
const USER_KEY = "clearmail_user";

const baseStats = [
    {
        icon: "✉",
        label: "Emails analyzed",
        value: "—",
        detail: "Saved email records",
        color: "blue"
    },
    {
        icon: "◈",
        label: "Promotional emails",
        value: "—",
        detail: "Classified as promotional",
        color: "purple"
    },
    {
        icon: "♡",
        label: "Protected emails",
        value: "—",
        detail: "Coming next",
        color: "green"
    },
    {
        icon: "↗",
        label: "Emails cleaned",
        value: "—",
        detail: "Completed cleanup records",
        color: "orange"
    }
];

const categories = [
    "Promotional",
    "Newsletter",
    "Important",
    "Social",
    "Other"
];

function readStoredUser() {
    try {
        return JSON.parse(
            sessionStorage.getItem(USER_KEY) || "null"
        );
    } catch {
        return null;
    }
}

function App() {
    const [authToken, setAuthToken] = useState(
        () => sessionStorage.getItem(TOKEN_KEY) || ""
    );

    const [authUser, setAuthUser] = useState(readStoredUser);
    const [isConnecting, setIsConnecting] = useState(false);
    const [authError, setAuthError] = useState("");
    const [activePage, setActivePage] = useState("overview");

    const [emailStats, setEmailStats] = useState(null);
    const [categoryCounts, setCategoryCounts] = useState(null);
    const [statsLoading, setStatsLoading] = useState(false);
    const [statsError, setStatsError] = useState("");

    const [cleanupStats, setCleanupStats] = useState(null);
    const [cleanupStatsLoading, setCleanupStatsLoading] = useState(false);
    const [cleanupStatsError, setCleanupStatsError] = useState("");

    const [protectedEmails, setProtectedEmails] = useState(null);
    const [protectedEmailsLoading, setProtectedEmailsLoading] = useState(false);
    const [protectedEmailsError, setProtectedEmailsError] = useState("");


    const isAuthenticated = Boolean(authToken && authUser);



    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const oauthStatus = params.get("oauth");

        if (!oauthStatus) {
            return;
        }

        // Remove OAuth query parameters from the address bar.
        window.history.replaceState(
            {},
            document.title,
            window.location.pathname
        );

        if (oauthStatus === "error") {
            setAuthError("Google authentication failed. Please try again.");
            setIsConnecting(false);
            return;
        }

        if (oauthStatus !== "success") {
            return;
        }

        let cancelled = false;

        const exchangeHandoff = async () => {
            try {
                const response = await fetch("/api/auth/exchange", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    }
                });
                console.log("Exchange status:", response.status);
                const result = await response.json();
                console.log("Exchange response:", result);
                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Authentication exchange failed"
                    );
                }

                if (cancelled) {
                    return;
                }

                sessionStorage.setItem(TOKEN_KEY, result.token);
                console.log(
                    "Token saved:",
                    Boolean(sessionStorage.getItem(TOKEN_KEY))
                );

                sessionStorage.setItem(
                    USER_KEY,
                    JSON.stringify(result.user)
                );

                setAuthToken(result.token);
                setAuthUser(result.user);
                setAuthError("");
                setIsConnecting(false);

            } catch (error) {
                if (!cancelled) {
                    setAuthError(
                        error.message || "Google sign-in failed."
                    );

                    setIsConnecting(false);
                }
            }
        };

        exchangeHandoff();

        return () => {
            cancelled = true;
        };
    }, []);



    // Fetch email and category statistics.
    useEffect(() => {
        if (!authToken) {
            setEmailStats(null);
            setCategoryCounts(null);
            setStatsLoading(false);
            setStatsError("");
            return;
        }

        let cancelled = false;

        const fetchEmailStats = async () => {
            setStatsLoading(true);
            setStatsError("");

            try {
                const response = await fetch(
                    `${BACKEND_ORIGIN}/api/gmail/stats`,
                    {
                        headers: {
                            Authorization: `Bearer ${authToken}`
                        }
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message ||
                        "Could not fetch email statistics"
                    );
                }

                if (
                    typeof result.data?.analyzedEmails !== "number" ||
                    !result.data?.categoryCounts ||
                    typeof result.data.categoryCounts !== "object"
                ) {
                    throw new Error(
                        "Statistics response has an invalid format"
                    );
                }

                if (!cancelled) {
                    setEmailStats(result.data.analyzedEmails);
                    setCategoryCounts(result.data.categoryCounts);
                }
            } catch (error) {
                if (!cancelled) {
                    setEmailStats(null);
                    setCategoryCounts(null);
                    setStatsError(
                        error.message ||
                        "Could not load email statistics"
                    );
                }
            } finally {
                if (!cancelled) {
                    setStatsLoading(false);
                }
            }
        };

        fetchEmailStats();

        return () => {
            cancelled = true;
        };
    }, [authToken]);

    // Fetch cleanup statistics.
    useEffect(() => {
        if (!authToken) {
            setCleanupStats(null);
            setCleanupStatsLoading(false);
            setCleanupStatsError("");
            return;
        }

        let cancelled = false;

        const fetchCleanupStats = async () => {
            setCleanupStatsLoading(true);
            setCleanupStatsError("");

            try {
                const response = await fetch(
                    `${BACKEND_ORIGIN}/api/cleanup/stats`,
                    {
                        headers: {
                            Authorization: `Bearer ${authToken}`
                        }
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message ||
                        "Could not fetch cleanup statistics"
                    );
                }

                if (
                    typeof result.data?.cleanedEmails !== "number"
                ) {
                    throw new Error(
                        "Cleanup statistics response has an invalid format"
                    );
                }

                if (!cancelled) {
                    setCleanupStats(result.data);
                }
            } catch (error) {
                if (!cancelled) {
                    setCleanupStats(null);
                    setCleanupStatsError(
                        error.message ||
                        "Could not load cleanup statistics"
                    );
                }
            } finally {
                if (!cancelled) {
                    setCleanupStatsLoading(false);
                }
            }
        };

        fetchCleanupStats();

        return () => {
            cancelled = true;
        };
    }, [authToken]);

    // Fetch protected emails for the dashboard statistic.
    useEffect(() => {
        if (!authToken) {
            setProtectedEmails(null);
            setProtectedEmailsLoading(false);
            setProtectedEmailsError("");
            return;
        }

        let cancelled = false;

        const fetchProtectedEmails = async () => {
            setProtectedEmailsLoading(true);
            setProtectedEmailsError("");

            try {
                const response = await fetch(
                    `${BACKEND_ORIGIN}/api/protected-emails`,
                    {
                        headers: {
                            Authorization: `Bearer ${authToken}`,
                        },
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Could not fetch protected emails"
                    );
                }

                if (!Array.isArray(result.data)) {
                    throw new Error(
                        "Protected emails response has an invalid format"
                    );
                }

                if (!cancelled) {
                    setProtectedEmails(result.data);
                }
            } catch (error) {
                if (!cancelled) {
                    setProtectedEmails(null);
                    setProtectedEmailsError(
                        error.message || "Could not load protected emails"
                    );
                }
            } finally {
                if (!cancelled) {
                    setProtectedEmailsLoading(false);
                }
            }
        };

        fetchProtectedEmails();

        return () => {
            cancelled = true;
        };
    }, [authToken]);

    const handleConnectGmail = () => {
        setAuthError("");
        setIsConnecting(true);

        window.location.href = "/api/auth/google";
    };

    const handleSignOut = () => {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(USER_KEY);

        setAuthToken("");
        setAuthUser(null);
        setEmailStats(null);
        setCategoryCounts(null);
        setCleanupStats(null);
        setProtectedEmails(null);
        setProtectedEmailsLoading(false);
        setProtectedEmailsError("");
        setStatsError("");
        setCleanupStatsError("");
        setAuthError("");
        setIsConnecting(false);


    };

    const displayStats = baseStats.map((stat, index) => {
        let value = stat.value;
        let detail = stat.detail;

        if (index === 0) {
            value = statsLoading
                ? "..."
                : emailStats !== null
                    ? String(emailStats)
                    : "—";

            detail = statsLoading
                ? "Loading saved records..."
                : statsError
                    ? "Could not load count"
                    : isAuthenticated
                        ? "Saved email records"
                        : "Sign in to view statistics";
        }

        if (index === 1) {
            value = statsLoading
                ? "..."
                : categoryCounts !== null
                    ? String(categoryCounts.promotional ?? 0)
                    : "—";

            detail = statsLoading
                ? "Loading category count..."
                : statsError
                    ? "Could not load count"
                    : "Classified as promotional";
        }

        if (index === 2) {
            value = protectedEmailsLoading
                ? "..."
                : protectedEmails !== null
                    ? String(protectedEmails.length)
                    : "—";

            detail = protectedEmailsLoading
                ? "Loading protected emails..."
                : protectedEmailsError
                    ? "Could not load count"
                    : isAuthenticated
                        ? "Emails on your protection list"
                        : "Sign in to view statistics";
        }

        if (index === 3) {
            value = cleanupStatsLoading
                ? "..."
                : cleanupStats !== null
                    ? String(cleanupStats.cleanedEmails)
                    : "—";

            detail = cleanupStatsLoading
                ? "Loading cleanup history..."
                : cleanupStatsError
                    ? "Could not load count"
                    : "Completed cleanup records";
        }

        return { ...stat, value, detail };
    });

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">C</div>

                    <div>
                        <h2>ClearMail</h2>
                        <p>Gmail Storage Cleaner</p>
                    </div>
                </div>

                <p className="nav-heading">WORKSPACE</p>

                <nav className="navigation" aria-label="Main navigation">
                    {[
                        { id: "overview", icon: "▦", label: "Overview" },
                        { id: "emails", icon: "✉", label: "Emails" },
                        { id: "history", icon: "↻", label: "Cleanup history" },
                        { id: "rules", icon: "◇", label: "Rules & whitelist" },
                    ].map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={`nav-item ${activePage === item.id ? "active" : ""}`}
                            onClick={() => setActivePage(item.id)}
                            aria-current={activePage === item.id ? "page" : undefined}
                        >
                            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="privacy-card">
                        <div className="privacy-icon">✓</div>

                        <div>
                            <h3>Your inbox, your control</h3>
                            <p>
                                Protection checks help keep important
                                emails safe.
                            </p>
                        </div>
                    </div>

                    <div className="workspace-profile">
                        <div className="profile-avatar">
                            {authUser?.name
                                ? authUser.name.charAt(0).toUpperCase()
                                : "C"}
                        </div>

                        <div>
                            <h3>
                                {authUser?.name || "Your workspace"}
                            </h3>
                            <p>
                                {isAuthenticated
                                    ? authUser.email
                                    : "Not signed in"}
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <p>
                        Workspace <span>/</span> {({ overview: "Overview", emails: "Emails", history: "Cleanup history", rules: "Rules & whitelist" })[activePage]}
                    </p>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "14px"
                        }}
                    >
                        <div className="preview-status">
                            <span
                                className="status-dot"
                                style={{
                                    background: isAuthenticated
                                        ? "#28a779"
                                        : "#e5a63b"
                                }}
                            />

                            {isAuthenticated
                                ? "Gmail connected"
                                : "Not connected"}
                        </div>

                        <button
                            type="button"
                            onClick={
                                isAuthenticated
                                    ? handleSignOut
                                    : handleConnectGmail
                            }
                            disabled={isConnecting}
                            style={{
                                border: "none",
                                borderRadius: "9px",
                                padding: "11px 15px",
                                background: isAuthenticated
                                    ? "#eef2f8"
                                    : "#2259d6",
                                color: isAuthenticated
                                    ? "#43516a"
                                    : "#ffffff",
                                fontSize: "12px",
                                fontWeight: 700,
                                cursor: isConnecting
                                    ? "wait"
                                    : "pointer",
                                opacity: isConnecting ? 0.7 : 1
                            }}
                        >
                            {isConnecting
                                ? "Waiting for Google..."
                                : isAuthenticated
                                    ? "Sign out"
                                    : "Connect Gmail"}
                        </button>
                    </div>
                </header>

                <div className="dashboard-content">
                    {authError && (
                        <div
                            role="alert"
                            style={{
                                marginBottom: "18px",
                                padding: "12px 15px",
                                borderRadius: "10px",
                                background: "#fff0f0",
                                color: "#b42318",
                                fontSize: "12px"
                            }}
                        >
                            {authError}
                        </div>
                    )}

                    {statsError && isAuthenticated && (
                        <div
                            role="alert"
                            style={{
                                marginBottom: "18px",
                                padding: "12px 15px",
                                borderRadius: "10px",
                                background: "#fff8e8",
                                color: "#875b12",
                                fontSize: "12px"
                            }}
                        >
                            Email statistics couldn't load: {statsError}
                        </div>
                    )}

                    {cleanupStatsError && isAuthenticated && (
                        <div
                            role="alert"
                            style={{
                                marginBottom: "18px",
                                padding: "12px 15px",
                                borderRadius: "10px",
                                background: "#fff8e8",
                                color: "#875b12",
                                fontSize: "12px"
                            }}
                        >
                            Cleanup statistics couldn't load: {cleanupStatsError}
                        </div>
                    )}

                    {protectedEmailsError && isAuthenticated && (
                        <div
                            role="alert"
                            style={{
                                marginBottom: "18px",
                                padding: "12px 15px",
                                borderRadius: "10px",
                                background: "#fff8e8",
                                color: "#875b12",
                                fontSize: "12px"
                            }}
                        >
                            Protected emails couldn't load: {protectedEmailsError}
                        </div>
                    )}

                    {activePage === "overview" && (
                        <>
                            <section className="welcome-section">
                                <div className="welcome-copy">
                                    <p className="eyebrow">
                                        YOUR EMAIL WORKSPACE
                                    </p>

                                    <h1>
                                        A calmer inbox
                                        <br />
                                        starts with <span>clarity.</span>
                                    </h1>

                                    <p className="welcome-description">
                                        Understand your inbox, review cleanup
                                        activity, and keep important emails
                                        protected.
                                    </p>

                                    {!isAuthenticated && (
                                        <p
                                            style={{
                                                marginTop: "12px",
                                                fontSize: "12px",
                                                color: "#64718b"
                                            }}
                                        >
                                            Connect your Google account to get
                                            started.
                                        </p>
                                    )}
                                </div>

                                <div
                                    className="welcome-visual"
                                    aria-hidden="true"
                                >
                                    <div className="visual-circle circle-one"></div>
                                    <div className="visual-circle circle-two"></div>

                                    <div className="mail-illustration">
                                        <div className="mail-top">
                                            <span>✉</span>
                                            <span className="mail-dot"></span>
                                        </div>

                                        <div className="mail-line line-long"></div>
                                        <div className="mail-line line-short"></div>

                                        <div className="mail-check">✓</div>
                                    </div>

                                    <div className="floating-label">
                                        <span>✓</span> Protected first
                                    </div>
                                </div>
                            </section>

                            <section className="stats-section">
                                <div className="section-heading">
                                    <div>
                                        <h2>Inbox at a glance</h2>
                                        <p>
                                            A summary of your email activity.
                                        </p>
                                    </div>
                                </div>

                                <div className="stats-grid">
                                    {displayStats.map((stat) => (
                                        <article
                                            className="stat-card"
                                            key={stat.label}
                                        >
                                            <div
                                                className={`stat-icon ${stat.color}`}
                                            >
                                                {stat.icon}
                                            </div>

                                            <p className="stat-label">
                                                {stat.label}
                                            </p>

                                            <h3 className="stat-value">
                                                {stat.value}
                                            </h3>

                                            <p className="stat-detail">
                                                {stat.detail}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </section>

                            <section className="dashboard-panels">
                                <CleanupActivity
                                    token={isAuthenticated ? authToken : ""}
                                />

                                <CategoryBreakdown
                                    categoryCounts={categoryCounts || {}}
                                />
                            </section>

                            {/* Actual email list */}
                            <EmailList token={isAuthenticated ? authToken : ""} />

                        </>
                    )}

                    {activePage === "emails" && (
                        <section className="workspace-page">
                            <div className="workspace-page-heading">
                                <p className="eyebrow">YOUR INBOX</p>
                                <h1>Your emails</h1>
                                <p>Review categorized emails and choose what happens to them.</p>
                            </div>
                            <EmailList token={isAuthenticated ? authToken : ""} />
                        </section>
                    )}

                    {activePage === "history" && (
                        <section className="workspace-page">
                            <div className="workspace-page-heading">
                                <p className="eyebrow">ACTIVITY</p>
                                <h1>Cleanup history</h1>
                                <p>Review your cleanup activity and available actions.</p>
                            </div>
                            <CleanupActivity token={isAuthenticated ? authToken : ""} />
                        </section>
                    )}

                    {activePage === "rules" && (
                        <section className="workspace-page">
                            <div className="workspace-page-heading">
                                <p className="eyebrow">INBOX PROTECTION</p>
                                <h1>Rules &amp; whitelist</h1>
                                <p>Manage protected senders and emails you never want to lose.</p>
                            </div>
                            <div className="panel rules-coming-soon">
                                <div className="empty-state">
                                    <div className="empty-icon">◇</div>
                                    <h3>Protection controls are coming next</h3>
                                    <p>Your existing protected-email data remains active. The management interface will be added in the next step.</p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activePage === "overview" && <footer className="dashboard-footer">
                        <span>ClearMail · Gmail Storage Cleaner</span>
                        <span>
                            {isAuthenticated
                                ? "Google account connected"
                                : "Dashboard preview"}
                        </span>
                    </footer>}
                </div>
            </main>
            <ThemeToggle />
        </div>
    );
}

export default App;
