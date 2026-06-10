import React from 'react';
import YellowLine from '../assets/Yellow_Line.svg';
import MockupImage from '../assets/mockup.png';

const servicesList = [
  {
    id: 1,
    tagline: 'Office of multiple\ninterest content',
    title: 'Colaborative & partnership'
  },
  {
    id: 2,
    tagline: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight'
  },
  {
    id: 3,
    tagline: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
    hasSphere: true
  }
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container services-container">
        <h2 className="services-main-title">
          What we <span className="highlight-green">can</span><br />
          <span className="yellow-wrapper">
            offer
            <img src={YellowLine} alt="" className="yellow-line" />
          </span> you!
        </h2>

        <div className="services-list">
          {servicesList.map((service) => (
            <div key={service.id} className="service-row">
              <div className="service-col-tagline">
                {service.tagline.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                ))}
              </div>
              
              <div className="service-col-title">
                {service.hasSphere ? (
                  <span className="title-with-sphere">
                    Piloting digital con
                    <span className="sphere-wrapper">
                      fidence
                      <img 
                        src={MockupImage} 
                        alt="Abstract collage mockup" 
                        className="floating-mini-sphere" 
                      />
                    </span>
                  </span>
                ) : (
                  service.title
                )}
              </div>
              
              <div className="service-col-arrow">
                <svg width="81" height="12" viewBox="0 0 81 12" fill="none" className="service-arrow-svg">
                  <path d="M0 6H79M79 6L73 1M79 6L73 11" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
