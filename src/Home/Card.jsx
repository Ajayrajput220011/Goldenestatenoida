import React from 'react';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import data from '../compontes/data.jsx';

const Card = () => {
  
const navigate = useNavigate();
  const cards = data.slice(0, 4);
  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Safe navigate and scroll
  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2  px-3 lg:px-5 gap-6">
      {/* Left Side - Text Content */}
      <div className="  flex flex-col justify-center">
        <h2 className="font-semibold flex items-center mb-2">
          <div className="w-10 h-1 bg-blue-700"></div>
          <span className="text-blue-700 ml-2 text-3xl md:text-5xl lg:text-2xl">PROPERTIES</span>
        </h2>

        <h1 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4 ml-10">Trending properties</h1>

        <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug ">
        Build Your Dream with GOLDEN ESTATE Real Estate! Discover your perfect property with GOLDEN ESTATE Real Estate. Invest in our upcoming projects at budget-friendly prices. We offer a wide variety of property types—commercial, residential, and industrial—that are sure to impress. Explore great investment opportunities in prime locations like Delhi, Gurgaon, Noida, Greater Noida, and Bengaluru.
        </p>

        <Link
          to="/search"
 
onClick={() => handleNavigate("/search")}        
 className="bg-blue-700 text-white lg:ml-0 lg:mt-3  inline-block
 font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-57 md:w-100 md:p-4 mt-3 lg:mt-0 lg:p-2 lg:w-55 lg:mx-8 p-2"
        >
          VIEW ALL PROPERTIES
        </Link>
      </div>

      {/* Right Side - Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2   gap-4">
        {cards.map((prop) => (
          <div
            key={prop.id}
            className="relative rounded-lg overflow-hidden shadow  "
          >
            <Link to={`/details/${prop.id}`}>
              <div className="aspect-w-4 aspect-h-3 overflow-hidde ">
                <img
                  src={prop.image1}
                  alt={prop.title}
                  className="w-full   h-[35vh] md:h-[50vh] lg:h-[35vh] transform transition-transform duration-300 ease-in-out hover:scale-110 "
                  onError={(e) => (e.target.src = '/default.jpg')}
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/60 to-transparent text-white p-3">
                <h3 className="text-sm md:text-3xl  lg:text-sm font-bold truncate">{prop.title}</h3>
                <div className="text-sm md:text-3xl  lg:text-sm flex justify-between">
                  <span>{prop.location}</span>
                  <span>{prop.area}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
