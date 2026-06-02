import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about container" id="about">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <div className="title-divider"></div>
      </div>
      
      <div className="about-content text-only">
        <div className="about-text-col">
          <p>
            Hello! I'm <strong>Vaibhav Kharvi</strong>, a dedicated Full Stack Developer 
            with a strong passion for building modern, clean, and scalable digital solutions. 
            Currently, I am expanding my expertise as a <strong>MERN Stack Intern</strong>, where I actively
            develop full-stack applications using MongoDB, Express.js, React.js, and Node.js.
            I enjoy transforming complex problems into simple, beautiful, and intuitive user interfaces. 
            When I'm not coding, you can find me exploring new technologies, contributing to
            open-source projects, or learning about the latest trends in web development.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
