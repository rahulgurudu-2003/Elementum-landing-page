import React from 'react';
import YellowLine from "../assets/Yellow_Line.svg";
import RedVector from "../assets/Red_Vector.svg";
import BlackVector from "../assets/Black_Vector.svg";
import RightEllipse from "../assets/Right_Ellipse.svg";


import FirstMan from "../assets/First_Man.png";
import SecondMan from "../assets/Second_Man.png";
import ThirdMan from "../assets/Third_man.png";
import FourthMan from "../assets/fourth_man.png";
import FifthMan from "../assets/fifth_man.png";
import SixthMan from "../assets/Sixth_man.png";
import SeventhMan from "../assets/seventh_man.png";
import EightMan from "../assets/Eight_man.png";

const avatars = [
  {
    id: 1,
    url: FirstMan,
    alt: 'Creative Team Member 1',
    className: 'hero-avatar-1'
  },
  {
    id: 2,
    url: SecondMan,
    alt: 'Creative Team Member 2',
    className: 'hero-avatar-2'
  },
  {
    id: 3,
    url: ThirdMan,
    alt: 'Creative Team Member 3',
    className: 'hero-avatar-3'
  },
  {
    id: 4,
    url: FourthMan,
    alt: 'Creative Team Member 4',
    className: 'hero-avatar-4'
  },
  {
    id: 5,
    url: FifthMan,
    alt: 'Creative Team Member 5',
    className: 'hero-avatar-5'
  },
  {
    id: 6,
    url: SixthMan,
    alt: 'Creative Team Member 6',
    className: 'hero-avatar-6'
  },
  {
    id: 7,
    url: SeventhMan,
    alt: 'Creative Team Member 7',
    className: 'hero-avatar-7'
  },
  {
    id: 8,
    url: EightMan,
    alt: 'Creative Team Member 8',
    className: 'hero-avatar-8'
  }
];

const Hero = () => {
  return (
    <section className="hero-section">
      <img src={RedVector} alt="" className="vector-2510" />
      <img src={BlackVector} alt="" className="vector-2511" />

      <div className="container hero-container">
        <div className="hero-title-wrapper">
          <h1 className="hero-title">
            The <span className="yellow-wrapper">
              thinkers
              <img src={YellowLine} alt="" className="yellow-line" />
            </span> and <br />
            doers were ch<span className="highlight-pink">anging</span><br />
            the <span className="highlight-green">status</span> Quo with
          </h1>
          <img src={RightEllipse} alt="" className="purple-shape" />
        </div>

        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Togeather,<br />
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        <div className="avatars-wave-container">
          {avatars.map((avatar) => (
            <div key={avatar.id} className={`avatar-wrapper ${avatar.className}`}>
              <img src={avatar.url} alt={avatar.alt} className="avatar-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
