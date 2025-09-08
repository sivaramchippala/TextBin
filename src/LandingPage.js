import React from "react";
import "./LandingPage.css";
import { NavLink, useNavigate } from "react-router-dom";

const LandingPage = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/TextShare");
    };
    const closeNavbar = () => {
        const navbar = document.getElementById("navbarNav");
        if (navbar && navbar.classList.contains("show")) {
            navbar.classList.remove("show"); // just hide it
        }
    };

    // Smooth scroll to section with offset to account for fixed navbar
    const handleNavClick = (e, id) => {
        // allow keyboard/regular anchor behavior if JS disabled -> keep href
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return;
        const NAVBAR_HEIGHT = 72; // px — tweak if your navbar is taller/shorter
        const top = el.getBoundingClientRect().top + window.pageYOffset - NAVBAR_HEIGHT;
        window.scrollTo({ top, behavior: "smooth" });
    };

    return (
        <div className="landing-page">
            {/* Transparent Navbar */}
            <nav className="navbar navbar-expand-lg navbar-light fixed-top px-3">
                <div className="container-fluid">
                    {/* Brand */}
                    <a className="navbar-brand fw-bold text-gradient" href="/">
                        TEXTBIN
                    </a>
                    {/* Hamburger toggler */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Collapsible navlinks */}
                    <div className="collapse navbar-collapse ms-auto" id="navbarNav">
                        <div className="navbar-nav ms-auto d-flex align-items-center">
                            <a
                                href="#features"
                                className="nav-link mx-2"
                                onClick={(e) => {
                                    handleNavClick(e, "features");
                                    closeNavbar();
                                }}
                            >
                                Features
                            </a>
                            <a
                                href="#how"
                                className="nav-link mx-2"
                                onClick={(e) => {
                                    handleNavClick(e, "how");
                                    closeNavbar();
                                }}
                            >
                                How It Works
                            </a>
                            <a
                                href="#feedback"
                                className="nav-link mx-2"
                                onClick={(e) => {
                                    handleNavClick(e, "feedback");
                                    closeNavbar();
                                }}
                            >
                                Feedback
                            </a>

                            <button
                                onClick={() => {
                                    handleClick();
                                    closeNavbar();
                                }}
                                className="btn btn-sm btn-primary rounded-pill fw-bold ms-lg-3 mt-2 mt-lg-0"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>


            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">TEXTBIN</h1>
                    <p className="hero-subtitle">
                        Quick, secure text sharing for developers and teams
                    </p>
                    <button
                        onClick={handleClick}
                        className="btn btn-light btn-lg shadow rounded-pill fw-bold"
                    >
                        Start Sharing
                    </button>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features-section">
                <h2 className="section-title">Features</h2>
                <div className="features-cards">
                    <div className="feature-card">
                        <i className="bi bi-shield-lock"></i>
                        <h5>Secure Sharing</h5>
                        <p>All texts are end-to-end encrypted and protected.</p>
                    </div>
                    <div className="feature-card">
                        <i className="bi bi-lightning-charge"></i>
                        <h5>Lightning Fast</h5>
                        <p>No waiting. Share or retrieve text in seconds.</p>
                    </div>
                    <div className="feature-card">
                        <i className="bi bi-people"></i>
                        <h5>For Teams</h5>
                        <p>Perfect for quick collaboration between team members.</p>
                    </div>
                    <div className="feature-card">
                        <i className="bi bi-incognito"></i>
                        <h5>Private</h5>
                        <p>No signup needed. Text auto-purged after retrieval.</p>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how" className="how-section">
                <h2 className="section-title">How It Works</h2>
                <div className="how-cards">
                    <div className="how-card how-card-1">
                        <i className="bi bi-clipboard-data"></i>
                        <h5>Paste Your Text</h5>
                        <p>Paste code, configuration, or notes into a simple interface.</p>
                    </div>
                    <div className="how-card how-card-2">
                        <i className="bi bi-key"></i>
                        <h5>Get a Share Code</h5>
                        <p>Generate a unique, secure 6-digit code for sharing instantly.</p>
                    </div>
                    <div className="how-card how-card-3">
                        <i className="bi bi-receipt"></i>
                        <h5>Share & Retrieve</h5>
                        <p>Enter the code anywhere to securely retrieve your text.</p>
                    </div>
                    <div className="how-card how-card-4">
                        <i className="bi bi-clock"></i>
                        <h5>Auto Expiration</h5>
                        <p>Your shared text will be automatically expired after 24 hours.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="feedback" className="testimonials-section">
                <h2 className="section-title">User Feedback</h2>
                <div className="testimonial-cards">
                    <div className="testimonial-card">
                        <p>
                            "This platform has completely transformed how I manage and share
                            my text snippets efficiently."
                        </p>
                        <h6>– Professional User</h6>
                    </div>
                    <div className="testimonial-card">
                        <p>
                            "Super fast, simple, and secure. A must-have tool for quick
                            collaboration and sharing."
                        </p>
                        <h6>– Tech Enthusiast</h6>
                    </div>
                    <div className="testimonial-card">
                        <p>
                            "The auto-purge feature gives me peace of mind. Secure sharing has
                            never been easier."
                        </p>
                        <h6>– Developer</h6>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <h2>Ready to Start Sharing?</h2>
                <p>
                    Join thousands of developers using TEXTBIN for secure, instant text
                    sharing.
                </p>
                <a href="/TextShare" className="btn btn-lg btn-primary px-5 rounded-pill fw-bold shadow">Get Started</a>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p>
                    &copy; {new Date().getFullYear()}{" "}
                    <span className="text-gradient">TEXTBIN</span>. Made for developers,
                    by developers.
                </p>
            </footer>
        </div>
    );
};

export default LandingPage;
