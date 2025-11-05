import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const PremiumConsultation = () => {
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
    <div className="py-10  px-3 lg:px-2 bg-white">
      <div className="max-w-1xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Right Content */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="flex items-center">
            <div className="w-10 h-1 bg-blue-700"></div>
            <span className="text-blue-700 ml-2 text-3xl md:text-5xl lg:text-2xl">About Us</span>
          </h2>

          <h3 className="text-xl text-justify md:text-4xl lg:text-2xl font-semibold mb-4">
            Fueled by the passion of our team, innovative ideas, and solid experience
          </h3>

          <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug">
           Driven by the innovative ideas and dedication of over 200 employees and backed by more than three decades of experience, GOLDEN ESTATE delivers professional real estate services that provide flexible and client-focused solutions. Our steadfast commitment to surpassing customer expectations, coupled with deep insights into the Indian economy and its opportunities, empowers us to craft exceptional real estate offerings. Supported by a collaborative culture that strengthens our team, we specialize in property sales and purchases, leasing, documentation, valuation, investment advisory, and strategic consulting.
          </p>

          <Link to="/contact" onClick={() => handleNavigate("/contact")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-35 md:w-65 md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-35 lg:mx-8 p-2">
                      CONNECT US
                    </Link>
        </div>

        {/* Left Image */}
        <div className="w-full lg:w-1/2 overflow-hidden rounded-lg ">
          <img
            src="/ar20.jpg"
            alt="Consultation"
            className="w-full h-auto rounded-lg shadow-md transform transition-transform duration-300 ease-in-out hover:scale-110 "
          />
        </div>
      </div>
    </div>
  );
};

export default PremiumConsultation;
