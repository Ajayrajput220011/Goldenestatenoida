import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { GoArrowDown } from "react-icons/go";
import { useEffect } from "react";
import {useNavigate } from "react-router-dom";

import 'swiper/css';

const Slider = () => {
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
  const images = [
    '/ar71.jpg',
    '/ar74.jpg',
    '/ar81.jpg',
  ];

  return (
    <div className="relative overflow-hidden mt-22 md:mt-30 lg:mt-0 z-10 w-full">
      {/* Floating Text Over Slider */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4 z-50">
        <h1 className="text-2xl sm:text-3xl md:text-5xl  font-bold">
         Your trusted guide in the real 
        </h1>
        <h1 className="text-2xl sm:text-3xl  md:text-5xl  font-bold py-2">
          estate journey
        </h1>

        <GoArrowDown className="text-4xl sm:text-5xl md:text-6xl my-4 animate-bounce text-blue-600" />

        <h3 className="text-lg sm:text-xl md:text-3xl lg:text-2xl mb-6">
          We help turn your property goals into reality
        </h3>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/search"
             onClick={() => handleNavigate("/search")} className="bg-blue-700 text-white px-8 lg:px-6 py-2 text-xl md:text-3xl lg:text-xl  rounded "
          >
            Buy a Property
          </Link>
          <Link
            to="/lease2"
             onClick={() => handleNavigate("/lease2")} className="bg-white text-black px-6 py-2 text-xl md:text-3xl lg:text-xl  rounded "
          >
            Lease a Property
          </Link>
        </div>
      </div>

      {/* Swiper Slider */}
      <div className="w-full h-[400px]  lg:h-[400px] ">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Autoplay]}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-100  "
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Slider;
