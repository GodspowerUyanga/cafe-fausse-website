import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [activeLink, setActiveLink] = useState('/');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="nav-container">
        <Link to="/" className={`logo ${activeLink === '/' ? 'active' : ''}`} onClick={() => { setActiveLink('/'); setIsMenuOpen(false); }}>
          <h1>Café Fausse</h1>
        </Link>
        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li>
              <Link to="/" className={activeLink === '/' ? 'active' : ''} onClick={() => { setActiveLink('/'); setIsMenuOpen(false); }}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className={activeLink === '/menu' ? 'active' : ''} onClick={() => { setActiveLink('/menu'); setIsMenuOpen(false); }}>
                Menu
              </Link>
            </li>
            <li>
              <Link to="/reservations" className={activeLink === '/reservations' ? 'active' : ''} onClick={() => { setActiveLink('/reservations'); setIsMenuOpen(false); }}>
                Reservations
              </Link>
            </li>
            <li>
              <Link to="/about" className={activeLink === '/about' ? 'active' : ''} onClick={() => { setActiveLink('/about'); setIsMenuOpen(false); }}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={activeLink === '/gallery' ? 'active' : ''} onClick={() => { setActiveLink('/gallery'); setIsMenuOpen(false); }}>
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