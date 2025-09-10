import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section">
      <h2 className="about-title">About Café Fausse</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Established in <strong>2010</strong> by <strong>Chef Antonio Rossi</strong> and 
            <strong> restaurateur Maria Lopez</strong>, Café Fausse was born out of a vision 
            to bring the warmth of traditional Italian cuisine into a contemporary dining space. 
            Together, they combined Chef Rossi’s culinary mastery with Maria’s refined sense of 
            hospitality to create a restaurant that celebrates both heritage and innovation.
          </p>
          <p>
            Over the years, Café Fausse has evolved into a <strong>premier dining destination</strong>, 
            renowned for its elegant ambience, artisanal coffee, and chef-inspired menus. From 
            <strong>handmade pastas and gourmet pastries</strong> to curated wines and signature 
            coffee blends, every detail is crafted to provide an experience that excites the senses.
          </p>
          <p>
            Our mission is simple yet profound: to deliver an <em>unforgettable dining journey</em> 
            that reflects <strong>quality, creativity, and passion</strong>. Every guest who walks 
            through our doors is welcomed like family, while every dish tells a story of tradition, 
            artistry, and innovation.
          </p>
          <p>
            Today, Café Fausse stands as more than a restaurant, it is a <strong>culinary landmark</strong> 
            where food lovers, families, and business elites gather to savor moments of flavor, 
            culture, and timeless hospitality.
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
