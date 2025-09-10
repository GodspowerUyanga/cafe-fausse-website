import React from 'react';
import './Gallery.css';

const galleryItems = [
  {
    image: '/images/gallery-ribeye-steak.webp',
    title: 'Modern Steak',
    description: 'Café Fausse blends sleek design with a relaxing atmosphere, perfect for enjoying your favorite Steak.',
  },

  {
    image: '/images/gallery-cafe-interior.webp',
    title: 'Modern Elegance',
    description: 'Café Fausse blends sleek design with a relaxing atmosphere, perfect for enjoying your favorite coffee.',
  },
  {
    image: '/images/gallery-special-event.webp',
    title: 'Bohemian Vibes',
    description: 'Eclectic décor and warm colors create a vibrant space for casual gatherings at Café Fausse.',
  },
  {
    image: '/images/home-cafe-fausse.webp',
    title: 'Rustic Comfort',
    description: 'Wooden tables, soft lighting, and cozy seating make Café Fausse a home away from home.',
  },

   {
    image: 'https://images.squarespace-cdn.com/content/v1/63dde481bbabc6724d988548/1db486dd-0d77-41e4-9d16-ba013798e075/10.jpeg',
    title: 'Sunlit Tables',
    description: 'Enjoy your coffee in a bright and airy corner, with sunlight enhancing every sip.',
  },

  {
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
    title: 'Premium Coffee Bar',
    description: 'Watch our baristas craft signature coffees and explore Café Fausse’s finest blends.',
  },

  {
    image: 'https://images.stockcake.com/public/c/a/c/caceb267-25de-4880-bbbb-4a822723273f_large/cozy-indoor-ambiance-stockcake.jpg',
    title: 'Sunny Corner',
    description: 'Natural sunlight fills our café, enhancing the aroma of freshly brewed coffee and pastries.',
  },
  
  {
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1',
    title: 'Pastry Heaven',
    description: 'Freshly baked pastries and desserts beautifully displayed, ready to complement your coffee.',
  },

   {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    title: 'Industrial Chic',
    description: 'Exposed materials and modern fixtures for a trendy Café Fausse experience.',
  },

  {
    image: 'https://static.vecteezy.com/system/resources/thumbnails/054/446/834/small_2x/a-spacious-indoor-garden-features-an-abundance-of-greenery-and-natural-light-providing-a-serene-escape-with-comfortable-seating-for-visitors-to-enjoy-nature-s-beauty-and-tranquility-photo.jpg',
    title: 'Verdant Oasis',
    description: 'Step into a lush indoor garden at Café Fausse, where sunlight filters through large glass windows, illuminating a vibrant array of greenery. This serene setting offers a tranquil escape, perfect for savoring your favorite coffee amidst nature\'s beauty.'
   }  

];

function Gallery() {
  return (
    <section className="gallery">
      <h2 className="gallery-title">Café Fausse Gallery</h2>
      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <div key={index} className="gallery-item">
            <img src={item.image} alt={item.title} className="gallery-image" />
            <div className="gallery-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button className="read-more-btn">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
