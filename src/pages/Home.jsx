import React, { useState } from 'react';
import { Link } from 'react-router-dom'
const Home = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", "Medical", "Watering", "Educational", "Transport"];

    const allServices = [
        { id: 1, name: "City Medical Clinic", category: "Medical", price: 100, location: "Downtown" },
        { id: 2, name: "Green Garden Watering", category: "Watering", price: 25, location: "Suburbs" },
        { id: 3, name: "Advanced Math Tutoring", category: "Educational", price: 40, location: "Online" },
        { id: 4, name: "Express Van Transport", category: "Transport", price: 15, location: "City Wide" },
    ];

    const filtered = allServices.filter(s =>
        (selectedCategory === "All" || s.category === selectedCategory) &&
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-blue-200 py-16 px-4 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Nyabiheke Community Services </h1>
                <div className="max-w-xl mx-auto">
                    <input
                        type="text"
                        placeholder="Search for services..."
                        className="w-full p-4 rounded-full text-gray-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </section>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-3 my-8 px-4">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full border transition-all ${selectedCategory === cat
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-600 border-gray-300 hover:border-blue-600"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="max-w-6xl mx-auto px-4 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map(service => (
                    <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wide">
                            {service.category}
                        </span>
                        <h3 className="text-xl font-bold mt-3 text-gray-800">{service.name}</h3>
                        <p className="text-gray-500 text-sm mb-4">📍 {service.location}</p>
                        <div className="flex justify-between items-center mt-auto">
                            <span className="text-lg font-bold text-gray-900">${service.price}/hr</span>
                            
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;