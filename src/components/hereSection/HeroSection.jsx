import React, { useEffect } from "react";
import "./HeroSection.css";

export default function HeroSection() {
  const imgs = [
    "/assets/hero1.jpeg",
    "/assets/hero2.jpeg",
    "/assets/hero3.jpeg",
    "/assets/hero4.jpeg",
    "/assets/hero5.jpeg",
  ];

  useEffect(() => {
    const center = document.querySelector(".hero__center");
    if (!center) return;

    const images = Array.from(center.querySelectorAll("img"));
    const start = () =>
      document.querySelectorAll(".column__track")
        .forEach(t => t.classList.add("animate"));

    if (images.length === 0) { start(); return; }

    let loaded = 0;
    const mark = () => { if (++loaded >= images.length) start(); };
    images.forEach(img => {
      if (img.complete) mark();
      else {
        img.addEventListener("load", mark, { once: true });
        img.addEventListener("error", mark, { once: true });
      }
    });
    const t = setTimeout(start, 2500);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="hero-section" aria-label="Hero: Premier Schools Exhibition">
      <div className="hero-section__inner">
        {/* LEFT */}
        <div className="hero__left">
          <h1 className="hero__title">
            Discover Gurugram’s
            <strong className="hero__title-strong">Top 30+ Schools</strong>
          </h1>
          <p className="hero__subtitle">ALL IN ONE PLACE</p>

          <div className="hero__pill" role="group" aria-label="Event details">
            <div className="hero__pill-left">
              <div className="pill__headline">Apparel House,</div>
              <div className="pill__sub muted">Sec 44, Gurugram</div>
            </div>
            <div className="pill__divider" aria-hidden="true" />
            <div className="hero__pill-right">
              <div className="pill__headline">2-3 August 2025</div>
              <div className="pill__sub muted">Sat-Sun | 10AM - 6PM</div>
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="hero__center" aria-hidden="true">
          <div className="image-stack">
            <div className="column col-1"><div className="column__track">
              <div className="oval"><img src={imgs[0]} alt="" /></div>
              <div className="oval"><img src={imgs[1]} alt="" /></div>
              <div className="oval"><img src={imgs[2]} alt="" /></div>
              <div className="oval"><img src={imgs[0]} alt="" /></div>
              <div className="oval"><img src={imgs[1]} alt="" /></div>
              <div className="oval"><img src={imgs[2]} alt="" /></div>
            </div></div>

            <div className="column col-2"><div className="column__track">
              <div className="oval"><img src={imgs[3]} alt="" /></div>
              <div className="oval"><img src={imgs[4]} alt="" /></div>
              <div className="oval"><img src={imgs[0]} alt="" /></div>
              <div className="oval"><img src={imgs[3]} alt="" /></div>
              <div className="oval"><img src={imgs[4]} alt="" /></div>
              <div className="oval"><img src={imgs[0]} alt="" /></div>
            </div></div>

            <div className="column col-3"><div className="column__track">
              <div className="oval"><img src={imgs[1]} alt="" /></div>
              <div className="oval"><img src={imgs[2]} alt="" /></div>
              <div className="oval"><img src={imgs[3]} alt="" /></div>
              <div className="oval"><img src={imgs[1]} alt="" /></div>
              <div className="oval"><img src={imgs[2]} alt="" /></div>
              <div className="oval"><img src={imgs[3]} alt="" /></div>
            </div></div>
          </div>
        </div>

        {/* RIGHT */}
        <aside className="hero__right" aria-labelledby="enquireHeading">
          <form className="enquire" onSubmit={handleSubmit} aria-label="Enquire form">
            <h2 id="enquireHeading">Enquire Now</h2>

            <label className="field">
              <input type="text" name="parentName" placeholder="Parent’s Name" required />
            </label>
            <label className="field">
              <input type="tel" name="phone" placeholder="Phone number" required />
            </label>
            <label className="field">
              <input type="text" name="grade" placeholder="Which grade are you looking for?" required />
            </label>

            {/* Split + Hover-fill button */}
            <div className="submit-row">
              <button className="submit-btn split" type="submit" aria-label="Submit enquiry">
                <span className="btn-fill" aria-hidden="true"></span>
                <span className="btn-icon" aria-hidden="true">↗</span>
                <span className="btn-text">SUBMIT</span>
              </button>
            </div>
          </form>
        </aside>
      </div>
    </section>
  );
}
