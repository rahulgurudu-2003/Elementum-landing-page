import React from 'react';
import YellowLine from '../assets/Yellow_Line.svg';
import whiteMan from '../assets/white_Man.png';
import OrangeMan from '../assets/Orange_man.png';
import PurpleMan from '../assets/Purple_man.png';
import SkyBlueMan from '../assets/Sky_blue_man.png';
import PinkMan from '../assets/Pink_man.png';
import SixthMan from '../assets/Sixth_man.png';
import ThirdMan from '../assets/Third_man.png';
import Red_Man from '../assets/Red_man.png';
import EightMan from '../assets/Eight_man.png';

const customerAvatars = [
  {
    id: 1,
    url: whiteMan,
    className: 'cust-avatar-1',
    alt: 'Customer 1'
  },
  {
    id: 2,
    url: OrangeMan,
    className: 'cust-avatar-2',
    alt: 'Customer 2'
  },
  {
    id: 3,
    url: PurpleMan,
    className: 'cust-avatar-3',
    alt: 'Customer 3'
  },
  {
    id: 4,
    url: SkyBlueMan,
    className: 'cust-avatar-4',
    alt: 'Customer 4'
  },
  {
    id: 5,
    url: EightMan,
    className: 'cust-avatar-5',
    alt: 'Customer 5'
  },
  {
    id: 6,
    url: PinkMan,
    className: 'cust-avatar-6',
    alt: 'Customer 6'
  },
  {
    id: 7,
    url: SixthMan,
    className: 'cust-avatar-7',
    alt: 'Customer 7'
  },
  {
    id: 8,
    url: Red_Man,
    className: 'cust-avatar-8',
    alt: 'Customer 8'
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container testimonials-container">

        {customerAvatars.map((avatar) => (
          <div key={avatar.id} className={`floating-customer-avatar ${avatar.className}`}>
            <img src={avatar.url} alt={avatar.alt} className="cust-img" />
          </div>
        ))}

        <h2 className="testimonials-title">
          <span className="highlight-green">What</span> our customer<br />
          says <span className="yellow-wrapper">
            About Us
            <img src={YellowLine} alt="" className="yellow-line" />
          </span>
        </h2>

        <div className="testimonial-card">
          <span className="quote-mark quote-start">“</span>
          <p className="testimonial-text">
            Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn`t used, which have also proved to be easy to use and reliable
          </p>
          <span className="quote-mark quote-end">”</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
