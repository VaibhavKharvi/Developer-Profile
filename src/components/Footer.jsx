import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand-section">
          <h3 className="footer-brand">V.</h3>
          <p className="footer-desc">
            A dedicated Full Stack Developer specializing in building modern, clean, and scalable digital solutions.
          </p>
        </div>
        
        <div className="footer-links-section">
          <div className="footer-col">
            <h4 className="footer-heading">Pages</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/experience">Experience</Link></li>
              <li><Link to="/projects">Work</Link></li>
              <li><Link to="/skills">Skills</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact">
              <li><a href="mailto:vaibhavkharvi08@gmail.com">vaibhavkharvi08@gmail.com</a></li>
              <li><a href="tel:+917353354226">+91 73533 54226</a></li>
              <li>India</li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-heading">Social</h4>
            <div className="footer-socials">
              <a href="https://github.com/VaibhavKharvi" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/vaibhav-kharvi-4798a0228/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
