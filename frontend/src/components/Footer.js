import React, { useState } from 'react';
import axios from 'axios';

function Footer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setMessage('Please enter a valid email.');
      return;
    }
    try {
      await axios.post('http://localhost:5000/newsletter', { name, email });
      setMessage('Thank you for signing up!');
      setName('');
      setEmail('');
    } catch (error) {
      setMessage('Error signing up. Please try again.');
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-contact">
          <h3>Café Fausse</h3>
          <p>1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
          <p>Phone:  (202) 555-4567</p>
          <p>Hours: Mon-Sat, 5pm - 11pm</p>
          <p>       Sun, 5pm - 9pm</p>
        </div>
        <div className="footer-newsletter">
          <h3>Join Our Newsletter</h3>
          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          {message && <p className="signup-message">{message}</p>}
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Café Fausse. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
