import React from "react";
import "./SchoolCards.css";

export default function SchoolCards() {
  const cards = [
    {
      id: 1,
      image: "/assets/school1.jpg",
      title: "Pre-Schools & Early Learning Centres",
      desc: "Nurturing foundational skills for toddlers and pre-primary children.",
    },
    {
      id: 2,
      image: "/assets/school2.webp",
      title: "K–12 CBSE Day Schools",
      desc: "Reputed schools offering complete schooling from Kindergarten to Grade 12.",
    },
    {
      id: 3,
      image: "/assets/school3.jpg",
      title: "Heritage to New-Age Schools",
      desc: "Time-tested schools to innovative pedagogy, tech-enabled, future-ready schools.",
    },
    {
      id: 4,
      image: "/assets/school4.jpeg",
      title: "International Curriculum Schools",
      desc: "Offering IB, Cambridge, Finnish and other global curricula with a global learning environment.",
    },
  ];

  const trackRef = React.useRef(null);
  const [active, setActive] = React.useState(0);

  // Observe the visible card in slider mode and update dots
  React.useEffect(() => {
    const root = trackRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll("[data-slide]"));
    if (!items.length) return;

    // IntersectionObserver updates active dot when slide is centered/visible
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number(e.target.getAttribute("data-index") || 0);
            setActive(i);
          }
        });
      },
      { root, threshold: 0.6 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToIndex = (i) => {
    const root = trackRef.current;
    if (!root) return;
    const target = root.querySelector(`[data-slide][data-index="${i}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section className="school-section" aria-labelledby="school-heading">
      <h2 id="school-heading" className="school-heading">
        Choose the School That Fits You Best
      </h2>

      {/* Track works both as grid (desktop) and slider (mobile) via CSS */}
      <div className="school-cards" ref={trackRef}>
        {cards.map((c, i) => (
          <article
            key={c.id}
            className="school-card"
            tabIndex={0}
            aria-label={c.title}
            data-slide
            data-index={i}
          >
            <img src={c.image} alt={c.title} className="school-card__img" />
            <div className="school-card__overlay" aria-hidden="true" />
            <div className="school-card__content">
              <h3 className="school-card__title">{c.title}</h3>
              <p className="school-card__desc">{c.desc}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination dots (only visible on mobile via CSS) */}
      <nav className="school-dots" aria-label="Slide pagination">
        {cards.map((_, i) => (
          <button
            key={i}
            className={`school-dot ${i === active ? "is-active" : ""}`}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active ? "true" : "false"}
            onClick={() => scrollToIndex(i)}
          />
        ))}
      </nav>
    </section>
  );
}
