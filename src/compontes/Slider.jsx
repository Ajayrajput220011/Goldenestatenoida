// SimilarProperties.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navigation } from 'swiper/modules';

import data from '../compontes/data.jsx';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const SimilarProperties = () => {
  
  const similarProperties = data.slice(0, 80);
  const navigate = useNavigate();
    // ✅ Scroll to top effect (optional — no undefined state now)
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
    <div className=" px-1 mt-4  md:mt-5 lg:mt-0 bg-black  lg:p-6 relative">
      
      <h2 className="font-semibold mb-2 flex items-center">

            <div className="w-10 h-1 bg-blue-700"></div>
            <span className="text-blue-700 ml-2 text-2xl md:text-5xl lg:text-text-2xl">Explore More Properties</span>
          </h2>

          <h1 className="text-2xl md:text-4xl lg:text-2xl font-semibold mb-4 md:mb-8 lg:mb-4 text-white ">Similar Properties</h1>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
           
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {similarProperties.map((prop, index) => (
          <SwiperSlide key={index}>
            <div className="rounded-lg bg-white text-black h-auto overflow-hidden">
                <Link
                 to={`/details/${prop.id}`}  onClick={() => handleNavigate(`/details/${prop.id}`)} 
                  
                >
                  <div className='overflow-hidden'>
              <img
                src={prop.image1}
                alt={prop.title}
                className="w-full h-48 md:h-80 lg:h-48 rounded-tl-lg rounded-tr-lg  transform transition-transform duration-300 ease-in-out hover:scale-110 "
                onError={(e) => (e.target.src = '/default.jpg')}
              />
              </div>
              </Link>
              <div className="p-2 text-md  md:text-3xl lg:text-sm">
                <h2 className="font-semibold text-md  md:text-4xl lg:text-[1.1rem] md:mb-5 lg:mb-0">Residential {prop.title}</h2>
                <p className=" text-gray-700 flex justify-between text-left md:mb-3 lg:mb-0"><strong>Property ID:</strong> {prop.id}</p>
                <p className=" text-gray-700 flex justify-between text-left md:mb-3 lg:mb-0"><strong>Area:</strong> {prop.area}</p>
                <p className=" text-gray-700 flex justify-between text-left md:mb-3 lg:mb-0 pt-2"><strong>Location:</strong>{prop.location}</p>

                <Link
                  to="/enquiry"  onClick={() => handleNavigate("/enquiry")}
                  className="block text-center bg-blue-600 text-white px-4 py-2 md:py-4 lg:py-2 mt-3 rounded text-lg md:text-4xl  lg:text-lg"
                >
                  Enquiry Now
                </Link>

              
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <button className="swiper-button-prev-custom absolute left-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-800">
        <FaChevronLeft size={20} />
      </button>
      <button className="swiper-button-next-custom absolute right-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-800">
        <FaChevronRight size={20} />
      </button>
    </div>
  );
};

export default SimilarProperties;
