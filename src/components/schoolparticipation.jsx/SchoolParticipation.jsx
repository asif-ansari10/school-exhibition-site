import React from "react";
import "./SchoolParticipation.css";

/** Auto-scrolling row (alternating directions). Pauses on hover/focus */
function AutoScrollRow({ logos, direction = "left" }) {
  // Duplicate so the marquee loops seamlessly
  const all = [...logos, ...logos];

  return (
    <div
      className={`logo-row logo-row--auto logo-row--${direction}`}
      role="group"
      aria-label="Participating school logos"
    >
      <div className="logo-track">
        {all.map((src, i) => (
          <div className="logo-card" key={`${direction}-${i}`}>
            <img src={src} alt={`School logo ${i + 1}`} draggable="false" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SchoolParticipation() {
  const STAT_CLASS = "stat stat--badge"; // <— Use the medal badge

  const stats = [
    { id: 1, value: "1 Million+", label: "Trusted by", sub: "Parents" },
    { id: 2, value: "22+ Years", sub: "of Legacy" },
    { id: 3, value: "500+", sub: "Participating Schools" },
    { id: 4, value: "17 Cities", sub: "Across the Globe" },
  ];

  // Replace with your real logo paths
  const logos = [
    "/assets/Schoollogo1.jpeg",
    "/assets/Schoollogo2.png",
    "/assets/Schoollogo3.webp",
    "/assets/Schoollogo4.png",
    "/assets/Schoollogo5.jpeg",
    "/assets/Schoollogo6.png",
    "/assets/Schoollogo7.jpg",
    "/assets/Schoollogo8.jpg",
    "/assets/Schoollogo9.png",
  ];

  return (
    <section className="participation">
      {/* STATS */}
<div className="participation__stats">
  {stats.map((s) => (
    <div key={s.id} className="stat stat--simple">
      <p className="stat__value">{s.value}</p>
      {s.label && <p className="stat__label">{s.label}</p>}
      {s.sub && <p className="stat__sub">{s.sub}</p>}
    </div>
  ))}
</div>


      <h2 className="participation__heading">Participating Schools</h2>

      {/* Auto-scroll rows (alternate directions) */}
      <AutoScrollRow logos={logos} direction="left" />
      <AutoScrollRow logos={logos} direction="right" />
    </section>
  );
}
