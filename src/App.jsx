import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutOne from "./components/AboutOne";
import AboutTwo from "./components/AboutTwo";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  useEffect(() => {
    const sections = [
      { id: "hero", className: "bg-hero" },
      { id: "about-one", className: "bg-about-one" },
      { id: "about-two", className: "bg-about-two" },
      { id: "services", className: "bg-services" },
      { id: "testimonials", className: "bg-testimonials" },
      { id: "newsletter", className: "bg-newsletter" }
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -45% 0px",
      threshold: 0.05
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionConfig = sections.find((s) => entry.target.id === s.id);
          if (sectionConfig) {
            sections.forEach((s) => document.body.classList.remove(s.className));
            document.body.classList.add(sectionConfig.className);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) observer.unobserve(el);
      });
      sections.forEach((s) => document.body.classList.remove(s.className));
    };
  }, []);

  return (
    <div className="app-wrapper">
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div id="about-one">
        <AboutOne />
      </div>
      <div id="about-two">
        <AboutTwo />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="newsletter">
        <Newsletter />
      </div>
      <Footer />
    </div>
  );
}

export default App;