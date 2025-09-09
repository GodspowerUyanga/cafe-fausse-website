import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section">
      <h2 className="about-title">About Café Fausse</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Café Fausse, located at <strong>Banana Island, Lagos</strong>, is a premier destination
            for coffee and culinary enthusiasts. Founded by <strong>Barr. Oreoluwa Akinwe</strong> on <strong>7th September 2025</strong>, our cafe blends
            elegance with comfort, offering artisanal coffee, gourmet pastries, and a welcoming atmosphere.
          </p>
          <p>
            Whether you are here for a morning coffee, a casual meet-up, or an evening retreat, Café Fausse
            promises a delightful experience filled with flavor and charm.
          </p>
        </div>
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" 
            alt="Café Fausse Interior" 
          />
        </div>
      </div>
    </section>
  );
}

export default About;
