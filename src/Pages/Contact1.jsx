import React from 'react';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Reachout from "../compontes/Reachout.jsx";
import { MdAttachEmail } from "react-icons/md";

const Contact1 = () => {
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
  const branches = [
    {
      title: 'Corporate Office',
      address: '322, 3rd Floor, Ocean Plaza, Sector-18, Noida-201301 (U.P)',
      phone: '+91-991-1115-914',
      phone1: '+91-931-0005-914',
    },
    {
      title: 'Greater Noida Branch',
      address: 'S.L. Tower, 1st & 3rd Floor, Alfa Commercial Belt, Greater Noida, Uttar Pradesh 201310',
      phone: '+91-931-032-1288',
    },
    {
      title: 'South Delhi Branch',
      address: 'A-32, First Floor, Feroz Gandhi Rd, Lajpat Nagar-II, New Delhi 110024',
      phone: '+91-931-032-1288',
    },
    {
      title: 'Gurugram Branch',
      address: 'JMD Regent Square GF-11 M.G. Road, Gurugram 122001',
      phone: '+91-931-032-1288',
    },
  ];

  return (
    <div className="bg-blue-500 border-blue-500 text-white px-2 lg:px-4 py-5 lg:py-10a">
      {/* Section Title */}
      <h2 className="text-2xl md:text-5xl lg:text-xl font-semibold mb-2 md:mb-6 lg:mb-2">
        Contact Us
      </h2>

      {/* Email Info */}
      <div className="flex items-center gap-2 mb-6">
        <span className="bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black">
          <MdAttachEmail className="text-3xl md:text-6xl lg:text-3xl   text-white" />
        </span>
        <span className="text-xl md:text-4xl lg:text-xl text-black">
          goldenestate5914@gmail.com
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left Column: Branch Info & CTA */}
        <div className="space-y-6">
          {/* Branch Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {branches.map((branch, index) => (
              <div
                key={index}
                className="hover:shadow-2xl p-4 rounded bg-black"
              >
                <h4 className="font-semibold text-base  md:text-3xl lg:text-base">
                  GOLDEN ESTATE Limited - {branch.title}
                </h4>
                <p className="text-sm  md:text-3xl lg:text-sm  mt-1 md:my-4  lg:my-0 lg:mt-1 leading-loose">
                  {branch.address}
                </p>
                <p className="text-sm  md:text-3xl lg:text-sm mt-2 font-semibold">
                  {branch.phone}{branch.phone1 ? `, ${branch.phone1}` : ''}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex  text-lg md:text-4xl lg:text-lg flex-wrap items-center gap-4 mt-6">
            <Link
              to="/applynow"
              onClick={() => handleNavigate("/applynow")}
              className="inline-block px-5 py-2 md:py-4 lg:py-2 bg-black text-white rounded"
            >
              Get in Touch
            </Link>
            <Link
              to="/search"
             onClick={() => handleNavigate("/search")}
              className="inline-block px-5 py-2 md:py-4 lg:py-2 border text-white rounded"
            >
              Explore Projects
            </Link>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="mt-[-50px] md:mt-[-50px] lg:mt-[-105px]">
          <Reachout />
        </div>
      </div>
    </div>
  );
};

export default Contact1;
