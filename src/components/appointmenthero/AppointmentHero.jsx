import React from "react";
import "./AppointmentHero.css";

export default function HeroAppointment() {
  return (
    <section className="appt-hero" aria-label="Pre-schedule appointments">
      <div className="appt-hero__inner">
        <div className="appt-hero__left">
          <div className="appt-kicker">Exciting Opportunities for Parents!</div>

          <h2 className="appt-title">
            Pre-schedule Your
            <span className="appt-title--big">School Appointments</span>
          </h2>

          <div className="appt-sub">To Avoid Rush</div>

          <button className="appt-cta" type="button" aria-label="Pre-schedule now">
            <span className="appt-cta__icon" aria-hidden>↗</span>
            <span className="appt-cta__label">PRE-SCHEDULE NOW</span>
          </button>
        </div>

        <div className="appt-hero__media" aria-hidden="true">
          <img
            className="appt-hero__image"
            src="/assets/appointment-photo.webp"
            alt=""
            draggable="false"
          />
        </div>
      </div>
    </section>
  );
}
