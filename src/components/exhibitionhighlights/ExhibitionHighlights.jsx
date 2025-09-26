import React, { useEffect, useMemo, useRef, useState } from "react";
import "./ExhibitionHighlights.css";

/** 3–6 highlight items (your data) */
const HIGHLIGHTS = [
  { icon: "person",  title: "Interact Directly with School Heads",  desc: "Get answers straight from the experts" },
  { icon: "note",    title: "Compare Curriculum & Pedagogy",        desc: "Understand the differences between CBSE, ICSE, IB, Cambridge, Finnish & more" },
  { icon: "percent", title: "Get Exclusive Fee Structures & Offers", desc: "Access transparent information and avail offers" },
  { icon: "board",   title: "Explore Schools Offerings",            desc: "Preview infrastructure, co-curricular, teaching methodology and culture" },
  { icon: "group",   title: "On-the-spot Counselling",              desc: "Guided shortlisting and application help" },
  { icon: "calendar",title: "Book Demo Classes",                    desc: "Experience teaching style before you decide" },
];

/** Tiny inline icon set */
function Icon({ name }) {
  switch (name) {
    case "person":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 20c1.8-3.5 6.2-3.5 8-3.5s6.2 0 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "note":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 8h6M8 12h6M8 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 14l2 2-4 4h-2v-2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "percent":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16.5" cy="16.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 18L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "board":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 16v4M12 20l-3 2M12 20l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "group":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 19c1.3-3 4.7-3 7-3s5.7 0 7 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default: // calendar
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Responsive visible slides */
function useVisibleSlides() {
  const [visible, setVisible] = useState(4);
  useEffect(() => {
    const m1 = window.matchMedia("(max-width: 640px)");
    const m2 = window.matchMedia("(min-width: 641px) and (max-width: 960px)");
    const m3 = window.matchMedia("(min-width: 961px) and (max-width: 1280px)");
    const update = () => {
      if (m1.matches) setVisible(1);
      else if (m2.matches) setVisible(2);
      else if (m3.matches) setVisible(3);
      else setVisible(4);
    };
    update();
    [m1, m2, m3].forEach((mq) => mq.addEventListener("change", update));
    return () => [m1, m2, m3].forEach((mq) => mq.removeEventListener("change", update));
  }, []);
  return visible;
}

export default function ExhibitionHighlights({
  title = "What Makes This Exhibition a Must-Visit",
  items = HIGHLIGHTS,
  autoplay = true,
  interval = 3000, // 3s like figma demo
}) {
  const visible = useVisibleSlides();
  const total = items.length;
  const maxIndex = Math.max(0, total - visible);

  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusInside, setFocusInside] = useState(false);

  const reducedMotion = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const clamp = (n) => Math.max(0, Math.min(maxIndex, n));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  // Autoplay (loop). Pause on hover/focus unless you want continuous play.
  useEffect(() => {
    if (!autoplay || reducedMotion || hovering || focusInside || total <= visible) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [autoplay, reducedMotion, hovering, focusInside, interval, total, visible, maxIndex]);

  const translate = -(index * (100 / visible));

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); prev(); }
  };

  return (
    <section className="exh-wrap" aria-labelledby="exh-title">
      <div className="exh-bg">
        <h2 id="exh-title" className="exh-title">{title}</h2>

        <div
          className="exh-region"
          role="region"
          aria-roledescription="carousel"
          aria-label="Exhibition highlights"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocusCapture={() => setFocusInside(true)}
          onBlurCapture={() => setFocusInside(false)}
        >
          <div id="exh-viewport" className="exh-viewport">
            <ul
              className="exh-track"
              style={{ transform: `translateX(${translate}%)` }}
            >
              {items.map((it, i) => (
                <li
                  key={i}
                  className="exh-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                >
                  <article className="exh-card">
                    <div className="exh-icon"><Icon name={it.icon} /></div>
                    <h3 className="exh-card-title">{it.title}</h3>
                    <p className="exh-card-desc">{it.desc}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          {/* Controls ONLY (no dots) */}
          <div className="exh-controls">
            <button className="exh-nav" aria-label="Previous slides" onClick={prev}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button className="exh-nav" aria-label="Next slides" onClick={next}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
{/* Bottom curve that cuts the purple into the white */}
<div className="exh-curve" aria-hidden="true">
  <svg viewBox="0 0 1440 260" preserveAspectRatio="none">
    <path d="M0,70 C 320,230 1120,230 1440,70 L1440,260 L0,260 Z" />
  </svg>
</div>

        
      </div>
    </section>
  );
}
