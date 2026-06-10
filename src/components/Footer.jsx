import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-divider-line"></div>
        <div className="footer-grid">
          
          <div className="footer-column">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-links-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#services">Service</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <ul className="footer-links-list">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#explore">Explore</a></li>
              <li><a href="#accessibility">Accesibility</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Follow Us</h4>
            <ul className="footer-links-list">
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer">Youtube</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            </ul>
          </div>

          <div className="footer-column address-col">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <address className="footer-address">
              <p>1498w Fluton ste, STE</p>
              <p>2D Chicago, IL 63867.</p>
              <p className="contact-phone">(123) 456789000</p>
              <p><a href="mailto:info@elementum.com" className="email-link">info@elementum.com</a></p>
            </address>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="copyright-text">©2023 Elementum. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
