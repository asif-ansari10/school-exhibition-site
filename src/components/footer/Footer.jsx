import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* LEFT GROUP — logo + offices */}
        <div className="footer__group footer__group--offices">
          <div className="footer__logo">
            <img src="/assets/logo.png" alt="Premier Schools Exhibition" />
          </div>

          <div className="footer__block">
            <div className="footer__icon" aria-hidden="true">
              <HiOutlineLocationMarker />
            </div>
            <div className="footer__content">
              <h4>Corporate Office</h4>
              <address>
                Suite B-5, Ballygunge Park Tower,<br />
                67B Ballygunge Circular Road,<br />
                Kolkata – 700019
              </address>
            </div>
          </div>

          <div className="footer__block">
            <div className="footer__icon" aria-hidden="true">
              <HiOutlineLocationMarker />
            </div>
            <div className="footer__content">
              <h4>Ahmedabad Office</h4>
              <address>
                12/AA, Swastik Chambers,<br />
                Near CU Shah College,<br />
                Ashram Road, Ahmedabad – 380009
              </address>
            </div>
          </div>
        </div>

        {/* RIGHT GROUP — call us + socials */}
        <div className="footer__group footer__group--contacts">
          <div className="footer__block">
            <div className="footer__icon" aria-hidden="true">
              <HiOutlinePhone />
            </div>
            <div className="footer__content">
              <h4>Call us</h4>
              <p><a href="tel:+919674805912">+91 96748 05912</a></p>
              <p><a href="tel:+919674585012">+91 96745 85012</a></p>
            </div>
          </div>

          <div className="footer__block">
            <div className="footer__content">
              <h4>Follow us</h4>
              <div className="footer__socials">
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                <a href="#" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__divider" />

      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} Premier Schools Exhibition. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
