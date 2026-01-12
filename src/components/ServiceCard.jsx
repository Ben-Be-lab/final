import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => {
  // Debugging: check if service.id exists in your console
  console.log("Service ID:", service.id);

  return (
    <div className="service-card">
      <div className="category-tag">{service.category}</div>
      <h3>{service.name}</h3>
      <p>📍 {service.location}</p>
      <div className="card-footer">
        <span className="price">${service.price}/hr</span>
        
        {/* 1. Changed 'button' to 'Link'
          2. Changed 'onClick' to 'to'
          3. Ensure service.id is not null/undefined
        */}
        <Link 
          to={`/book/${service.id || 'default'}`} 
          className="book-btn"
          style={{ textDecoration: 'none', display: 'inline-block' }}
        >
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;