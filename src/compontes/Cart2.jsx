// Card2.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import data from '../compontes/data.jsx'; // Your properties data

const Card2 = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {data.map((property) => (
        <div
          key={property.id}
          className="bg-white rounded-xl shadow-md overflow-hidden w-full max-w-sm"
        >
          <img
            src={property.image1}
            alt={property.name}
            className="w-full h-48 object-cover"
            onError={(e) => (e.target.src = '/default.jpg')}
          />
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-800">{property.name}</h2>
            <p className="text-sm text-gray-600">{property.location}</p>
            <p className="text-sm text-gray-700 mt-2">{property.description}</p>
            <p className="text-indigo-600 text-xl font-semibold mt-2">{property.price}</p>
            <Link
              to={`/details1/${property.id}`}
              className="mt-4 inline-block text-center bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card2;
