import React from 'react';

import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

// React Icons
import { SiGoogleforms, SiMicrostrategy } from "react-icons/si";
import { GrSettingsOption } from "react-icons/gr";
import { TbLocationFilled } from "react-icons/tb";

// Icon mapping
const iconMap = {
  SiGoogleforms: <SiGoogleforms className="text-xl md:text-6xl lg:text-3xl text-blue-700" />,
  SiMicrostrategy: <SiMicrostrategy className="text-xl md:text-6xl lg:text-3xl text-blue-700" />,
  GrSettingsOption: <GrSettingsOption className="text-xl md:text-6xl lg:text-3xl text-blue-700" />,
  TbArrowBadgeRightFilled: <TbLocationFilled className="text-xl md:text-6xl lg:text-3xl text-blue-700" />
};

// Data definition
const aboutData = {
  image: "/ar65.jpg",
  section: {
    tagline: "GOLDEN ESTATE Excellence",
    taglineColor: "text-white",
    taglineBarColor: "bg-blue-700",
    title: "Management",
    description:
      "GOLDEN ESTATE, backed by 200+ dedicated employees and 30 years of experience, provides expert real estate solutions that are adaptable, client-focused, and customized to meet every unique property requirement"
  },
  features: [
    { icon: "SiGoogleforms", label: "ASSESSMENT" },
    { icon: "SiMicrostrategy", label: "STRATEGY" },
    { icon: "GrSettingsOption", label: "EXECUTION" },
    { icon: "TbArrowBadgeRightFilled", label: "DIRECT" }
  ],
  cta: {
    text: "Connect  us",
    link: "/contact",
    bgColor: "bg-blue-700",
    hoverColor: "hover:bg-blue-700"
  }
};

const About4 = () => {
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
    <div className="max-w-1xl mx-auto px-3 lg:px-4 py-10 bg-black text-white">
      <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-8">
        
        {/* Image Section */}
        <div className="w-full lg:w-1/2 rounded-lg overflow-hidden">
          <img
            src={aboutData.image}
            alt="Mission"
            className="w-full h-[50vh] lg:h-[70vh] rounded-lg shadow transform transition-transform duration-300 ease-in-out hover:scale-110 "
          />
        </div>

        {/* Text Section */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="font-semibold flex items-center">
            <div className={`w-10 h-1 ${aboutData.section.taglineBarColor}`} ></div>
            <span className={`ml-2  text-blue-700  text-3xl md:text-5xl lg:text-2xl ${aboutData.section.taglineColor}`}>
              {aboutData.section.tagline}
            </span>
          </h2>

          <h1 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4 ">{aboutData.section.title}</h1>

          <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug">{aboutData.section.description}</p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            {aboutData.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3 md:space-y-5  lg:space-y-0 ">
               <span className='bg-white p-2  rounded-md border-double border-8 border-blue-600 shadow-md shadow-white'>
                 {iconMap[feature.icon]}
                 </span>
                <span className="text-lg   md:text-4xl lg:text-lg font-medium">{feature.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div>
            <Link to="/contact" onClick={() => handleNavigate("/contact")} className=" inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-35 md:w-65 md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-35 lg:mx-0 p-2">
                        CONNECT US
                      </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About4;
