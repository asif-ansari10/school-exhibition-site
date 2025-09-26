import React, { useEffect, useState } from "react";
import "./NavBar.css";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : "nav--top"}`} role="banner">
      <div className="nav__inner">
        <a href="/" className="nav__brand" aria-label="Premier Schools Exhibition">
          <img src="/assets/logo.png" alt="" className="nav__logo" />
        </a>

        <div className="nav__actions">
          <button
            className="btn-split"
            onClick={() =>
              document.getElementById("register")?.scrollIntoView({ behavior: "smooth" })
            }
            aria-label="Register now"
          >
            <span className="btn-split__icon" aria-hidden>↗</span>
            <span className="btn-split__text">REGISTER NOW</span>
          </button>
        </div>
      </div>
    </header>
  );
}
