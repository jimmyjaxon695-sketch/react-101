import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h2>About Me</h2>
        <div className="about-wrapper">
          <img
            src="wolf.jpg"
            alt="Profile"
            className="profile-image"
          />
          <p className="about-text">
            Hello! I'm  Brian a  passionate front-end developer with a love for creating innovative 
            web solutions. im curious,Adventures and thoughtful-someone who like exploring new ideas,from travel and music.im a mix of ambition,emotion,and laid back energy.

          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
