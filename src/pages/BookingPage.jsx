import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  // State for form inputs
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    date: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingPayload = {
      ...formData,
      serviceId: serviceId,
      serviceName: "Community Service", // You can pass this via props if you want
    };

    try {
      const response = await fetch('http://localhost:5000/api/book-service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate('/'); // Redirect to home after success
      } else {
        alert("Failed to book: " + data.message);
      }
    } catch (err) {
      console.error("Booking Error:", err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Complete Your Booking</h2>
        <p className="text-gray-500 mb-4 text-sm">Booking Reference: {serviceId}</p>

        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Full Name" 
            required 
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setFormData({...formData, customerName: e.target.value})}
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            required 
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="date" 
            required 
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
          
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingPage;