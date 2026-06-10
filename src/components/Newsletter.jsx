import React from 'react';
import OneArrow from '../assets/One.svg';
import TwoArrow from '../assets/Two.svg';
import LeftEllipse from '../assets/Left_Ellipse.svg';

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <img src={OneArrow} alt="" className="newsletter-arrow-one" />
      <img src={TwoArrow} alt="" className="newsletter-arrow-two" />
      
      <div className="container newsletter-container">
        <div className="newsletter-title-wrapper">
          <h2 className="newsletter-title">
            Subscribe to<br />
            our newsletter
          </h2>
        </div>
        
        <p className="newsletter-subtitle">
          To make your stay special and even more memorable
        </p>
        
        <button className="newsletter-submit-btn-only">
          Subscribe Now
        </button>
      </div>

      <img src={LeftEllipse} alt="" className="newsletter-purple-ellipse" />
    </section>
  );
};

export default Newsletter;
