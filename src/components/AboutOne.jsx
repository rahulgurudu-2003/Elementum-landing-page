import React from 'react';
import SuitMan from '../assets/Suit_man.png';
import RightPolygon from '../assets/Right_Polygon.svg';
import RightArrow from '../assets/Right_pointing_arrow.svg';
import YellowLine from '../assets/Yellow_Line.svg';
import AboveVector from '../assets/Above_vector.svg';

const AboutOne = () => {
  return (
    <section className="about-one-section">
      <div className="container about-one-container">
        <div className="about-text-content">
          <h2 className="about-title">
            <span className="yellow-wrapper">
              Tomorrow
              <img src={YellowLine} alt="" className="yellow-line" />
            </span> should<br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about-description">
            We are a team of strategists, designers communicators, researchers. Togeather, we belive that progress only happens when you refuse to play things safe.
          </p>
          <a href="#read-more" className="read-more-btn">
            Read more <img src={RightArrow} alt="" className="read-more-arrow" />
          </a>
        </div>

        <div className="about-image-wrapper">
          <img src={RightPolygon} alt="" className="about-right-polygon" />
          <div className="image-circle">
            <img
              src={SuitMan}
              alt="Creative team collaborating in a meeting"
              className="circle-img"
            />
          </div>
        </div>
      </div>
      <img src={AboveVector} alt="" className="about-above-vector-wave" />
    </section>
  );
};

export default AboutOne;
