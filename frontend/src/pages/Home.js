import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import './Home.css';

function Home() {
  return (
    <section className="home-section">

      {/* Hero Section */}
      <div className="hero-container">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=max&w=1600&q=80" 
          alt="Café Fausse Interior" 
          className="hero-image"
        />
        <div className="hero-overlay">
          <h1>Welcome to Café Fausse</h1>
          <p>Experience the pinnacle of gourmet dining and exquisite coffee at <strong>No 23 Banana Island, Lagos</strong>.</p>
          <p>Elegant interiors, hand-crafted beverages, and gourmet dishes await you.</p>
          <Link to="/reservations" className="cta-button">Reserve Your Table</Link> {/* Changed button to Link */}
        </div>
      </div>

      {/* Signature Highlights */}
      <div className="gallery-section">
        <h2>Why Choose Café Fausse</h2>
        <div className="gallery-grid">
          <div className="highlight-item">
            <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Premium Coffee"/>
            <h3>Premium Coffee</h3>
            <p>Hand-crafted, rich espresso and specialty drinks prepared by expert baristas.</p>
          </div>
          <div className="highlight-item">
            <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Gourmet Dining"/>
            <h3>Gourmet Dining</h3>
            <p>Fresh, seasonal ingredients cooked to perfection by our culinary team.</p>
          </div>
          <div className="highlight-item">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Elegant Interiors"/>
            <h3>Elegant Interiors</h3>
            <p>Luxurious and cozy ambiance, blending modern design with comfort.</p>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="gallery-section">
        <h2>Gallery Preview</h2>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Cafe Interior"/>
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Pastries & Coffee"/>
          <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Sunlit Tables"/>
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Premium Bar"/>
        </div>
      </div>

      {/* Signature Menu */}
      <div className="featured-menu-section">
        <h2>Signature Dishes</h2>
        <div className="menu-grid">
          <div className="menu-item">
            <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Grilled Ribeye Steak"/>
            <h3>Grilled Ribeye Steak</h3>
            <p>Juicy steak cooked to perfection with premium herbs and spices.</p>
          </div>
          <div className="menu-item">
            <img src="https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80" alt="Vegetarian Risotto"/>
            <h3>Vegetarian Risotto</h3>
            <p>Creamy risotto with fresh seasonal vegetables and parmesan finish.</p>
          </div>
          <div className="menu-item">
            <img src="https://media.istockphoto.com/id/1127940785/photo/stacked-vegetarian-sandwiches-of-arugula-artichoke-sun-dried-tomato-pesto.jpg?s=2048x2048&w=is&k=20&c=xEvCaSqxLmF4y7c7Y2r3AyqcNVQfB4KZHIyWOBens5c=" alt="Artisan Coffee"/>
            <h3>Artisan Coffee</h3>
            <p>Freshly brewed, rich espresso and signature specialty drinks.</p>
          </div>
          <div className='menu-item'>
            <img src="https://media.istockphoto.com/id/1479789937/photo/barista-pouring-coffee-to-cup-coffee-shop-small-business.jpg?s=612x612&w=0&k=20&c=QhGbtSvcCGfj7mfKz0zdYoUrPF0RD_uH7-f11b3jaEs=" alt="Classic Tiramisu"/>
            <h3>Artisan Cappuccino with Latte Art</h3>
            <p>Rich espresso combined with steamed milk and topped with beautiful latte art.</p>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="testimonial-section">
        <h2>Our Happy Guests</h2>
        <div className="testimonial-grid">
          <div className="testimonial">
            <p>"Café Fausse is a sanctuary of taste and elegance. Every visit is unforgettable!"</p>
            <span>- Aisha K.</span>
          </div>
          <div className="testimonial">
            <p>"The ambience, coffee, and dishes are all perfect. A must-visit in Lagos."</p>
            <span>- Emeka O.</span>
          </div>
        </div>
      </div>

      {/* Awards */}
      <div className="awards-section">
        <h2>Awards & Recognition</h2>
        <ul>
          <li>Michelin Star 2024</li>
          <li>Top 10 Cafés in Lagos - Culinary Guide</li>
          <li>"Best Café Experience" - Food Magazine</li>
        </ul>
      </div>

    </section>
  );
}

export default Home;