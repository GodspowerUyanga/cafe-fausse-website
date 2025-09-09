import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  // State to track the active navigation link
  const [activeLink, setActiveLink] = useState('/'); // Default to Home

  return (
    <header className="header">
      <div className="nav-container">
        <Link to="/" className={`logo ${activeLink === '/' ? 'active' : ''}`} onClick={() => setActiveLink('/')}>
          <h1>Café Fausse</h1>
        </Link>
        <nav className="nav">
          <ul>
            <li>
              <Link to="/" className={activeLink === '/' ? 'active' : ''} onClick={() => setActiveLink('/')}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className={activeLink === '/menu' ? 'active' : ''} onClick={() => setActiveLink('/menu')}>
                Menu
              </Link>
            </li>
            <li>
              <Link to="/reservations" className={activeLink === '/reservations' ? 'active' : ''} onClick={() => setActiveLink('/reservations')}>
                Reservations
              </Link>
            </li>
            <li>
              <Link to="/about" className={activeLink === '/about' ? 'active' : ''} onClick={() => setActiveLink('/about')}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={activeLink === '/gallery' ? 'active' : ''} onClick={() => setActiveLink('/gallery')}>
                Gallery
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;