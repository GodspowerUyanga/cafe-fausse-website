import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import html2pdf from 'html2pdf.js';

function Reservations() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [timeSlot, setTimeSlot] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [tableNumber, setTableNumber] = useState(null);
  const [confirmedData, setConfirmedData] = useState(null);
  const confirmationDate = new Date().toLocaleString();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setMessage('Invalid email');
      setIsSuccess(false);
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/reservations', { name, email, phone, guests, timeSlot });
      setMessage(response.data.message);
      const tableMatch = response.data.message.match(/table (\d+)/);
      setTableNumber(tableMatch ? tableMatch[1] : null);
      setConfirmedData({ name, email, phone, guests, timeSlot });
      setIsSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setGuests(1);
      setTimeSlot('');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Error creating reservation');
      setIsSuccess(false);
    }
  };

  const handleDownload = () => {
    const element = document.getElementById('receipt');
    const opt = {
      margin: 0.5,
      filename: 'reservation_receipt.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <section className="reservations-section">
      <h2>Make a Reservation</h2>
      {!isSuccess ? (
        <form onSubmit={handleSubmit} className="reservation-form">
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="tel" placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input type="number" min="1" placeholder="Number of Guests" value={guests} onChange={(e) => setGuests(e.target.value)} required />
          <input type="datetime-local" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} required />
          <button type="submit" className="cta-button">Reserve</button>
        </form>
      ) : (
        <div className="confirmation-container">
          <div id="receipt" className="receipt-card">
            <div className="receipt-header">
              <h1 className="receipt-logo-text">Café Fausse</h1>
              <h3 className="receipt-title">Reservation Confirmed</h3>
              <p className="receipt-confirmation-date">Confirmed on: {confirmationDate}</p>
            </div>
            <div className="receipt-message-container">
              <p className="receipt-message">
                Dear {confirmedData.name}, your reservation at Café Fausse has been successfully confirmed. We are delighted to host you for an exquisite dining experience.
              </p>
            </div>
            <div className="receipt-details">
              <table className="details-table">
                <tbody>
                  <tr>
                    <td className="label">Table Number:</td>
                    <td className="value">{tableNumber || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td className="label">Name:</td>
                    <td className="value">{confirmedData.name}</td>
                  </tr>
                  <tr>
                    <td className="label">Date & Time:</td>
                    <td className="value">{new Date(confirmedData.timeSlot).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="label">Number of Guests:</td>
                    <td className="value">{confirmedData.guests}</td>
                  </tr>
                  <tr>
                    <td className="label">Email:</td>
                    <td className="value">{confirmedData.email}</td>
                  </tr>
                  <tr>
                    <td className="label">Phone:</td>
                    <td className="value">{confirmedData.phone || 'Not provided'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="receipt-thanks-container">
              <p className="receipt-thanks">
                A confirmation email has been sent to {confirmedData.email}. Should you need to make any changes or have special requests, please contact our reservations team at +234 7068535088 or email reservations@cafefausse.com. We look forward to serving you.
              </p>
            </div>
            <div className="receipt-buttons">
              <button onClick={handleDownload} className="download-button">Download Receipt</button>
              <Link to="/" className="cta-button confirmation-button">Return to Home</Link>
            </div>
          </div>
        </div>
      )}
      {!isSuccess && message && <p className="error-message">{message}</p>}
    </section>
  );
}

export default Reservations;