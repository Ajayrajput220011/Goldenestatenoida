import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

const Error404 = () => {
  return (
    <div className="h-auto mt-22 md:mt-36 lg:mt-23  flex items-center justify-center bg-linear-to-r from-cyan-500 to-blue-500 px-4 md:px-10 py-5">
      <div className="bg-white shadow-xl rounded-3xl p-6 md:p-10  max-w-lg md:max-w-4xl lg:max-w-lg w-full text-center">
        {/* Icon */}
        <div className="text-blue-600 mb-6">
          <FaExclamationTriangle className="text-5xl md:text-6xl mx-auto" />
        </div>

        {/* 404 Code */}
        <h1 className="text-6xl md:text-7xl font-extrabold text-blue-700 mb-3">404</h1>

        {/* Message */}
        <h2 className="text-xl md:text-3xl lg::text-2xl font-semibold text-gray-800 mb-2">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-600 mb-6  text-sm  md:text-3xl lg:text-base">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Home Button */}
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white text-sm md:text-3xl lg:text-base px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Error404;
