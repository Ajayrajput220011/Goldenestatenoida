import React from 'react';
import { BsBoxArrowUpRight } from "react-icons/bs";
import Contact1 from './Contact1';

import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import Contact2 from './Contact2';

const LocationBenefits = () => {
  const navigate = useNavigate();
  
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
    <div
      className="w-full relative mt-22  md:mt-36 lg:mt-20  xl:mt-22 pt-2   text-white"
      style={{
        backgroundImage: 'url("/ar82.jpg")', // 🔁 Replace with your background image path
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay to darken background */}
      
      {/* Content on top of overlay */}
      <div className=" relative  z-10">
        {/* Optional: Banner image (if you still want to keep it separately) */}
        

        {/* Embedded Google Map */}
        <div className="w-full  h-[450px] pb-2 px-3">
          <iframe
            title="GOLDEN ESTATE Realty Map"
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3503.9991055134315!2d77.32333307549851!3d28.56978957569905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM0JzExLjIiTiA3N8KwMTknMzMuMyJF!5e0!3m2!1sen!2sin!4v1754560166134!5m2!1sen!2sin"
            width="100%"
            height="100%"
           
            
          ></iframe>
        </div>

        {/* Property Type Links */}
        <div className="grid bg-black grid-cols-1 md:grid-cols-2   lg:grid-cols-4 gap-4 text-center px-2 lg:px-0 py-2 border-t border-gray-700">
          <Link to="/Industrial"  onClick={() => handleNavigate("/Industrial")}  className="hover:text-[#00ccff] focus:text-[#00ccff] cursor-pointer flex px-2 lg:px-0  text-2xl  md:text-2xl lg:text-sm xl:text-xl text-white  justify-left lg:justify-center items-center gap-2">
            <  BsBoxArrowUpRight className="text-2xl  md:text-5xl lg:text-2xl text-blue-500" /> INDUSTRIAL PROPERTY
          </Link>
          <Link to="/commercial" onClick={() => handleNavigate("/commercial")}  className="hover:text-[#00ccff] focus:text-[#00ccff] cursor-pointer flex justify-left  text-2xl  md:text-2xl lg:text-sm xl:text-xl text-white lg:justify-center px-2 lg:px-0 items-center gap-2">
            < BsBoxArrowUpRight  className="text-2xl  md:text-5xl lg:text-2xl text-blue-500" /> COMMERCIAL PROPERTY
          </Link>
          <Link to="/residential"  onClick={() => handleNavigate("/residential")}  className="hover:text-[#00ccff] focus:text-[#00ccff] cursor-pointer flex justify-left text-2xl  md:text-2xl lg:text-sm xl:text-xl text-white  lg:justify-center px-2 lg:px-0 items-center gap-2">
            < BsBoxArrowUpRight className="text-2xl  md:text-5xl lg:text-2xl text-blue-500" /> RESIDENTIAL PROPERTY
          </Link>
          <Link to="/Institutional" onClick={() => handleNavigate("/Institutional")}  className="hover:text-[#00ccff] focus:text-[#00ccff] cursor-pointer flex justify-left text-2xl  md:text-2xl lg:text-sm xl:text-xl text-white  lg:justify-center px-2 lg:px-0 items-center gap-2">
            < BsBoxArrowUpRight  className="text-2xl  md:text-5xl lg:text-2xl text-blue-500" /> INSTITUTIONAL PROPERTY
          </Link>
        </div>
      </div>
      <Contact1/>
      <Contact2/>
    </div>
  );
};

export default LocationBenefits;
