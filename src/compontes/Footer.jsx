import React from 'react';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';


const Footer = () => {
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
    <footer className="bg-black text-white py-8 px-3 lg:px-12">
      {/* Top Row: Logo + Social Icons */}
      <div className="flex flex-col lg:flex-row justify-between items-left lg:items-center lg:mb-8">
        {/* Logo */}
        <div className="w-55 md:w-95 lg:w-55  h-10vh mb-4 xl:mb-0">
          <img src="/gold2.jpg" alt="Logo" className="h-full w-full" />
        </div>

        {/* Social Icons (XL only) */}
        <div className="hidden lg:flex space-x-2 text-xl">
          {[
            { icon: <FaFacebook size={20} />, link: 'https://facebook.com' },
            { icon: <FaTwitter size={20} />, link: 'https://twitter.com' },
            { icon: <FaInstagram size={20} />, link: 'https://instagram.com' },
            { icon: <FaLinkedin size={20} />, link: 'https://linkedin.com' },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="z-10 w-10 mt-[-30px] lg:mt-0 absolute lg:relative h-10 flex items-center justify-center bg-white rounded-md border-double border-8 border-blue-600 shadow-md shadow-white text-blue-700 mx-6 my-6 md:my-0"
            >
              {item.icon}
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Main Grid */}
      <div className=" w-full mx-auto grid grid-cols-1  lg:grid-cols-3 gap-10">
        {/* Company Info */}
        <div>
          <p className="text-justify text-sm  md:text-3xl lg:text-[13px] xl:text-[15px] leading-[1.7] ">
            At GOLDEN ESTATE, we take immense pride in faithfully following our core motto of "Simplifying Real Estate." 
            We are the only organization in Delhi/NCR that specializes in industrial, institutional, commercial, and residential properties. 
            GOLDEN ESTATE offers a wide range of real estate services across Delhi/NCR.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h2 className="text-lg  md:text-5xl  lg:text-lg font-semibold mb-4">Useful Links</h2>
          <div className="flex justify-between text-lg md:text-3xl lg:text-[15px] ">
            <ul className="space-y-2 md:space-y-5 lg:space-y-2">
              <li><Link to="/search" onClick={() => handleNavigate("/search")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Search Properties</Link></li>
              <li><Link to="/homeloan" onClick={() => handleNavigate("/homeLoan")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Home Loan</Link></li>
              <li><Link to="/about" onClick={() => handleNavigate("/about")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">About Us</Link></li>
              <li><Link to="/blog" onClick={() => handleNavigate("/blog")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Blog</Link></li>
              <li><Link to="/contact" onClick={() => handleNavigate("/contact")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Contact Us</Link></li>
              <li><Link to="/career" onClick={() => handleNavigate("/career")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Career</Link></li>
            </ul>
            <ul className="space-y-2 md:space-y-5 lg:space-y-2">
              <li><Link to="/disclaimer" onClick={() => handleNavigate("/disclaimer")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Disclaimer</Link></li>
              <li><Link to="/contact" onClick={() => handleNavigate("/contact")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Site Map</Link></li>
              <li><Link to="/privacypolicy" onClick={() => handleNavigate("/privacypolicy")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Privacy Policy</Link></li>
              <li><Link to="/termsconditions" onClick={() => handleNavigate("/termsconditions")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          {/* Social Icons (Mobile only) */}
          <div className="flex lg:hidden space-x-5 text-xl md:text-4xl lg:text-xl mb-4">
            <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400"><FaFacebook /></Link>
            <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400"><FaTwitter /></Link>
            <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400"><FaInstagram /></Link>
            <Link to="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400"><FaLinkedin /></Link>
          </div>

          <h2 className="text-lg  md:text-5xl lg:text-lg font-semibold mb-4">Contact</h2>
          <p className="mb-5 text-lg: md:text-3xl lg:text-[15px]  leading-snug">
            322, 3rd Floor, Ocean Plaza, <br />
            GOLDEN ESTATE, <br />
            Sector-18, Noida-201301 (U.P)
          </p>

          {/* Phone Row */}
          <Link to="tel:+919911115914" className="mb-5 flex items-center space-x-4">
            <div className="w-10 h-10 md:w-20 md:h-20 lg:w-10 lg:h-10 flex items-center justify-center bg-white rounded-md border-double border-8 border-blue-600 shadow-md text-blue-700">
              <FaPhoneAlt className='text-[18px] md:text-[50px]  lg:text-[18px] ' />
            </div>
            <span className="text-base md:text-4xl  lg:text-[15px]  text-white">+91 - 9911115914</span>
          </Link>

          {/* Email Row */}
          <Link to="mailto:info@goldenestate.in" className="mb-5 flex items-center space-x-4">
            <div className="w-10 h-10 md:w-20 md:h-20 lg:w-10 lg:h-10 flex items-center justify-center bg-white rounded-md border-double border-8 border-blue-600 shadow-md text-blue-700">
              <FaEnvelope className='text-[18px] md:text-[50px]  lg:text-[18px] ' />
            </div>
            <span className="text-base md:text-4xl  lg:text-[15px]  text-white">info@goldenestate.in</span>
          </Link>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center mt-10 text-md md:text-4xl lg:text-[20px]   text-white">
        &copy; {new Date().getFullYear()} GOLDEN ESTATE . All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
