import React, { useState } from 'react';

 export const BookingForm = () => {
  const [booking, setBooking] = useState({ fullName: '', email: '', phone: '', date: '', time: '' });
  const [isBooked, setIsBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation check
    if (booking.fullName && booking.email.includes('@') && booking.date && booking.time) {
      setIsBooked(true);
    } else {
      alert("Please fill in all fields correctly.");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', border: '1px solid #ddd', padding: '20px' }}>
      <h2>Clinic Appointment</h2>
      {isBooked ? (
        <div style={{ padding: '20px', background: '#e6fffa' }}>
          <h3>Confirmation</h3>
          <p>Thank you, {booking.fullName}! Your appointment is set for {booking.date} at {booking.time}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" required onChange={(e) => setBooking({...booking, fullName: e.target.value})} />
          
          <label>Email</label>
          <input type="email" required onChange={(e) => setBooking({...booking, email: e.target.value})} />
          
          <label>Phone Number</label>
          <input type="tel" required onChange={(e) => setBooking({...booking, phone: e.target.value})} />
          
          <label>Date</label>
          <input type="date" required onChange={(e) => setBooking({...booking, date: e.target.value})} />
          
          <label>Time</label>
          <input type="time" required onChange={(e) => setBooking({...booking, time: e.target.value})} />
          
          <button type="submit" style={{ marginTop: '15px' }}>Book Appointment</button>
        </form>
      )}
    </div>
  );
};
