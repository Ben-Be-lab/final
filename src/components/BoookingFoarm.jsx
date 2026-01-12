// src/components/BookingForm.jsx
const BookingForm = ({ serviceId }) => {
  return (
    <form className="booking-form">
      <h3>Booking for Service #{serviceId}</h3>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email Address" />
      <input type="date" />
      <button type="submit">Confirm Booking</button>
    </form>
  );
};

export default BookingForm;