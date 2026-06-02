import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import heroImg from '../assets/Professional_image-removebg-preview.png';

const Hero = () => {
  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="greeting">Hello, I'm</span>
          <span className="name">Vaibhav Kharvi</span>
        </h1>
        
        <h2 className="role">
          <span className="text-gradient">Full Stack Developer</span>
        </h2>
        
        <p className="description">
          I build clean, scalable, and user-centric digital experiences. 
          Currently specializing in the MERN stack to turn complex problems into elegant solutions.
        </p>
        
        <div className="cta-buttons">
          <Link to="/projects" className="btn primary">
            View Projects <span className="arrow">↗</span>
          </Link>
          <Link to="/contact" className="btn secondary">
            Contact Me
          </Link>
        </div>
        
        <div className="hero-tech-stack">
          <p>Tech Stack</p>
          <div className="tech-icons">
            <span>MongoDB</span>
            <span>Express</span>
            <span>React</span>
            <span>Node.js</span>
          </div>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="image-wrapper">
          <img src={heroImg} alt="Vaibhav Kharvi" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
