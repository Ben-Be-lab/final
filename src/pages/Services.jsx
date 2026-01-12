import React, { useState } from 'react';

const Services = () => {
  // Mock data representing your specific community services
  const [services] = useState([
    { id: 1, name: "City Health Center", category: "Medical", location: "Downtown", price: "Free", rating: 4.8 },
    { id: 2, name: "Lawn & Garden Hydration", category: "Watering", location: "North Suburbs", price: 20, rating: 4.5 },
    { id: 3, name: "K-12 Math Tutoring", category: "Educational", location: "Online", price: 30, rating: 4.9 },
    { id: 4, name: "Elderly Transport Assist", category: "Transport", location: "City Wide", price: 15, rating: 4.7 },
    { id: 5, name: "Home Nursing Care", category: "Medical", location: "West End", price: 50, rating: 4.6 },
    { id: 6, name: "Community Shuttle", category: "Transport", location: "Station Area", price: 5, rating: 4.2 },
  ]);

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredServices = activeFilter === "All" 
    ? services 
    : services.filter(s => s.category === activeFilter);

  return (
    <div className="bg-gray-50 min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {["All", "Medical", "Watering", "Educational", "Transport"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeFilter === cat 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 p-6 rounded-xl shadow-lg text-white">
              <h4 className="font-bold mb-2">Need Help?</h4>
              <p className="text-xs opacity-90 mb-4">Can't find a specific service? Contact our community support.</p>
              <button className="bg-white text-blue-600 w-full py-2 rounded-lg text-xs font-bold uppercase">Contact Us</button>
            </div>
          </aside>

          {/* Main Content */}
          <section className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {activeFilter} Services
              </h2>
              <p className="text-gray-500 text-sm">{filteredServices.length} results found</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <div key={service.id} className="bg-white group rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                  <div className="h-32 bg-gray-200 relative">
                     {/* Placeholder for service image */}
                     <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest text-xs">
                        {service.category} Image
                     </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {service.name}
                      </h4>
                      <span className="flex items-center text-yellow-500 text-sm font-bold">
                        ★ {service.rating}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm flex items-center mb-4">
                      <span className="mr-1">📍</span> {service.location}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Price Range</p>
                        <p className="text-lg font-extrabold text-gray-900">
                          {service.price === "Free" ? "Free" : `$${service.price}/hr`}
                        </p>
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm shadow-blue-200 transition-all">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Services;