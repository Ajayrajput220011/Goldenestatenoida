import React from 'react';
import Slider from './Slider';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from './Card';
import New from './New';
import { BsPersonBoundingBox } from "react-icons/bs";
import { FaHandshake } from "react-icons/fa6";
import { BsBuildingsFill } from "react-icons/bs";
import { GoPasskeyFill } from "react-icons/go";
import { FaHandHoldingUsd } from "react-icons/fa";

import { FaClipboardCheck, FaFileAlt, FaMoneyBillWave, FaBell } from "react-icons/fa";



const Home = () => {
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
    <div className='  mt-11 lg:mt-18 mb-2 '>
      <Slider />

      {/* Highlight Boxes */}
      <div className="bg-white py-12 ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-center">
          {/* Box 1 */}
          <div className="flex flex-col items-center space-y-4">
           <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
           <BsPersonBoundingBox className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
           </span>
            <p className="text-lg   md:text-4xl lg:text-lg font-medium">Let experts guide your property decisions.</p>
            <Link to="/applynow" onClick={() => handleNavigate("/applynow")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-70 md:w-md md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-60 lg:mx-8 p-2">
              Get in Touch
            </Link>
          </div>

          {/* Box 2 */}
          <div className="flex flex-col items-center space-y-4 border-y py-5 lg:py-0 md:border-y-0 md:border-x border-gray-300 px-4">
            <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
            <FaHandshake className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
            </span>
            <p className="text-lg   md:text-4xl lg:text-lg font-medium">You decide, we deliver.</p>
            <Link to="/search" onClick={() => handleNavigate("/search")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl w-70 md:w-md md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-60 lg:mx-8 p-2">
              EXPLORE PROPERTIES
            </Link>
          </div>

          {/* Box 3 */}
          <div className="flex flex-col items-center space-y-4">
           <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
            <FaBell className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
            </span>
            <p className="text-lg   md:text-4xl lg:text-lg font-medium">Stay updated with GOLDEN ESTATE.</p>
            <Link to="/blog" onClick={() => handleNavigate("/blog")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl w-70 md:w-md md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-60 lg:mx-8 p-2">
              EXPLORE MORE
            </Link>
          </div>
        </div>
      </div>

      <Card />

      {/* Statement Section */}
      <div className="bg-gray-100 py-10 px-3  lg:px-5 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className=" text-lg  md:text-4xl lg:text-2xl  font-semibold text-black text-justify lg:text-center">
           Radiating Belief, Growing Morals, Creating Impact
          </h2>
          <p className=" mt-2  md:mt-5 lg:mt-2 text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug ">
           GOLDEN ESTATE Real Estate proudly owns and manages a remarkable portfolio of premium properties across India’s growing and dynamic regions.
We source high-quality assets with a strong foundation and drive value through smart and strategic development. 


          </p>
          <Link to="/about"  
onClick={() => handleNavigate("/about")} className=" inline-block mt-2 text-lg md:text-2xl lg:text-[1.1rem]  text-blue-700 hover:underline font-semibold">
            KNOW MORE
          </Link>
        </div>
      </div>

      <New />

      {/* Experience Section */}
      <section className="flex flex-col lg:flex-row w-full mt-3 lg:mt-0  px-3 lg:px-5  p-0 lg:p-2 lg:p-5 gap-6 bg-white">
        {/* Image */}
        <div className="w-full lg:w-1/2 overflow-hidden rounded-lg">
          <img src="/ar76.jpg" alt="Warehouse" className="w-full h-[35vh] md:h-[50vh]  lg:h-[95vh] rounded-lg transform transition-transform duration-300 ease-in-out hover:scale-110" />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-4 ">
          <div className="flex items-center">
            <div className="w-10 h-1 bg-blue-700"></div>
            <h2 className="text-blue-700 ml-2 text-3xl md:text-4xl lg:text-2xl">A Journey Through Unmatched Excellence</h2>
          </div>
          <h1 className="text-2xl md:text-4xl lg:text-2xl font-semibold mb-4 ml-10">We will take care of all your home-buying concerns.</h1>
          <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug ">
          Buying or selling a property can feel confusing and stressful. That’s why our expert team at GOLDEN ESTATE is here to support you at every step. With our skilled professionals by your side, turning your dream home into reality becomes simple and worry-free.
          </p>
          <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug ">
          
Just choose your desired location and property—we’ll handle everything else. From answering your questions to providing a smooth and seamless experience, we’ve got you covered.
Because owning your dream home isn’t just a dream—it’s a promise we help you fulfill.
          </p>

          {/* Services */}
          <div className="grid gide-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <div className="flex items-center space-x-5  ">
               <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'>
              < BsBuildingsFill className="text-3xl md:text-6xl lg:text-3xl   text-white " />
              </span>
              <span className="text-gray-800  text-lg md:text-4xl lg:text-lg">Property valuation</span>
            </div>
            <div className="flex items-center space-x-5 ">
              <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'>
              <FaFileAlt className="text-3xl md:text-6xl lg:text-3xl   text-white" />
              </span>
              <span className="text-gray-800  text-lg md:text-4xl lg:text-lg">Legal documentation</span>
            </div>
            <div className="flex items-center space-x-5 ">
             <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'>
              <FaHandHoldingUsd className="text-3xl md:text-6xl lg:text-3xl   text-white" />
              </span>
              <span className="text-gray-800  text-lg md:text-4xl lg:text-lg">Financial management</span>
            </div>
            <div className="flex items-center space-x-5 ">
              <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'>
              <GoPasskeyFill className="text-3xl md:text-6xl lg:text-3xl   text-white" />
              </span>
              <span className="text-gray-800  text-lg md:text-4xl lg:text-lg">Acquisition</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link to="/contact" 
onClick={() => handleNavigate("/contact")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-35 md:w-65 md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-35 lg:mx-8 p-2">
            CONNECT US
          </Link>
        </div>
      </section>

      {/* Final CTA Section */}
      <div className="bg-white text-center py-10  ">
        <p className="text-lg md:text-3xl lg:text-lg tracking-widest text-gray-500 uppercase mb-2">
         Skilled and Seasoned Professionals
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-2xl font-bold text-black mb-4">
         Looking to invest in your next property?
        </h2>
        <p className="text-lg md:text-3xl lg:text-lg text-gray-600 mb-6 md:mb-12 lg:mb-6">
          Book a one-on-one consultation today.
        </p>
        <Link to="/applynow" 
onClick={() => handleNavigate("/applynow")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-3xl lg:text-xl  w-70 md:w-65 md:p-4 md:mt-5 lg:mt-0 lg:p-2 lg:w-35 lg:mx-8 p-2">
          Get in Touch
        </Link>
      </div>
    </div>
  );
};

export default Home;
