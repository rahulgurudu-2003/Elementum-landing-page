import React from 'react';
import Student from '../assets/Student.png';
import YellowLine from '../assets/Yellow_Line.svg';
import RightArrow from '../assets/Right_pointing_arrow.svg';
import RightAngle from '../assets/Right_Angle.svg';
import BelowVector from '../assets/Below_vector.svg';

const AboutTwo = () => {
  return (
    <section className="about-two-section">
      <div className="container about-two-container">
        <div className="about-image-wrapper left-side">
          <img src={RightAngle} alt="" className="about-two-left-triangle" />
          
          <img src={RightAngle} alt="" className="about-two-right-triangle" />
          
          <div className="image-circle">
            <img 
              src={Student} 
              alt="Co-workers working on a laptop" 
              className="circle-img"
            />
          </div>
        </div>

        <div className="about-text-content">
          <h2 className="about-title">
            <span className="highlight-green">See</span> how we can<br />
            help you <span className="yellow-wrapper">
              progress
              <img src={YellowLine} alt="" className="yellow-line" />
            </span>
          </h2>
          <p className="about-description">
            We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
          </p>
          <a href="#read-more" className="read-more-btn">
            Read more <img src={RightArrow} alt="" className="read-more-arrow" />
          </a>
        </div>
      </div>
      
      <img src={BelowVector} alt="" className="about-below-vector-wave" />
    </section>
  );
};

export default AboutTwo;
