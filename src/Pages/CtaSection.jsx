import React from 'react';
import { HiMiniHandThumbUp } from "react-icons/hi2";
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
const CtaSection = () => {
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
    <div className="flex flex-col  mb-0 lg:mb-5 md:flex-row relative items-center justify-center bg-white py-5 px-3 lg:px-0 ">
      {/* Container */}
      <div className="bg-blue-900 rounded-xl flex flex-col md:flex-row overflow-hidden shadow-xl w-full max-w-4xl xl:max-w-7xl">
        
        {/* Image */}
        <div className=" h-50 lg:h-70 w-79  md:h-100 md:w-[92%] lg:w-md  overflow-hidden   absolute  mt-[-20px]  lg:mt-[-60px] rounded-2xl">
          <img
            src="/call.jpg" // Replace with your image path
            alt="Customer Support"
            className="w-full h-full transform transition-transform duration-300 ease-in-out hover:scale-110 "
          />
        </div>
           <span className='bg-blue-500 p-2  rounded-full absolute border-double   mt-35 md:mt-80 lg:mt-50 ml-10   border-8 border-white shadow-md shadow-black'>
              < HiMiniHandThumbUp  className="text-white  text-3xl  md:text-6xl lg:text-2xl " />
              </span>

        {/* Text & Buttons */}
        <div className="lg:w-1/2 mt-45 md:mt-95 lg:mt-0 p-6 lg:ml-115  md:p-10 text-white flex flex-col justify-center">
          <h2 className="text-2xl md:text-4xl font-semibold mb-5 mt-2 lg:mt-0">
            Ready To Embrace 
          </h2>
          <h2 className="text-2xl md:text-4xl  font-semibold mb-2">
           Excellence?
          </h2>
          <p className="text-lg leading-normal md:text-3xl lg:text-lg text-justify mb-6">
  Together, let’s elevate and redefine your global presence!
</p>

          <div className="flex flex-wrap gap-4 text-sm md:text-3xl lg:text-sm">
            <Link
             to="https://wa.me/+91-9911115914"
             target="_blank"
             rel="noopener noreferrer"
             
 className=" w-43 lg:w-30 inline-block rounded-md py-2 text-center items-center justify-center bg-black text-white font-semibold  transition"
           >Talk To Us
           </Link>
            <Link  to="/enquiryform"  
onClick={() => handleNavigate("/enquiryform")} className="bg-white text-blue-700 px-5 py-2 rounded  transition duration-300">
              Get Instant Quotes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;
