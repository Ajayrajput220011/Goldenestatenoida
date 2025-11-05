import React, { useState, useEffect } from 'react';
import { FaArrowUp, FaWhatsapp, FaTimes } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { GoChevronDown } from 'react-icons/go';
import { RiMenu3Fill } from 'react-icons/ri';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const [showScrollButton, setShowScrollButton] = useState(false);
  const navigate = useNavigate();

  const handleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
  }, [menuOpen]);
   useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMenu();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-black text-white px-3 lg:px-6 xl:px-3 py-2 shadow-md z-50">
        <div className="max-w-1xl mx-auto flex justify-between items-center">
          <Link to="/" className="overflow-hidden w-55 md:w-95 lg:w-50 xl:w-55">
            <img src="/gold2.jpg" className="w-full h-full " alt="Logo" />
          </Link>

          {/* Mobile Hamburger */}
          <div className="lg:hidden  mt-5 flex items-center">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-white"
              aria-label="Open menu"
            >
              <RiMenu3Fill className='text-[35px] md:text-[70px] xl:text-[35px]'  />
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 text-sm lg:text-[1rem] xl:text-base">
            <Link to="/search"  onClick={() => handleNavigate("/search")} className="hover:text-[#00ccff] focus:text-[#00ccff]">Search Property</Link>
            <Link to="/about"  onClick={() => handleNavigate("/about")}className="hover:text-[#00ccff] focus:text-[#00ccff]">About Us</Link>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdown('company')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className=" cursor-pointer hover:text-[#00ccff] focus:text-[#00ccff] flex items-center" aria-haspopup="true">
                Company <GoChevronDown />
              </button>
              {openDropdown === 'company' && (
                <div className="absolute top-full mt-2 bg-white text-black p-4 flex w-[35rem] gap-6 z-40 shadow-lg">
                  <div>
                    <h2 className="font-semibold mb-2">Buy Commercial Property</h2>
                    <div className="space-y-2 text-sm">
                      <Link to="/buyoffice" onClick={() => handleNavigate("/buyoffice")} className="block hover:text-blue-500">Buy Office in Nehru Place</Link>
                      <Link to="/shopsale" onClick={() => handleNavigate("/shopsale")} className="block hover:text-blue-500">Shop for sale in Lajpat Nagar 2</Link>
                    </div>
                  </div>
                  <div>
                    <h2 className="font-semibold mb-2">Lease Commercial Property</h2>
                    <div className="space-y-2 text-sm">
                      <Link to="/shopsouth" onClick={() => handleNavigate("/shopsouth")}  className="block hover:text-blue-500">Shop for rent in South Ex Part 1</Link>
                      <Link to="/shoplajpat" onClick={() => handleNavigate("/shoplajpat")}  className="block hover:text-blue-500">Shop for rent in Lajpat Nagar 2</Link>
                      <Link to="/shopgreater" onClick={() => handleNavigate("/shopgreater")}  className="block hover:text-blue-500">Shop for rent in Greater Kailash 2</Link>
                      <Link to="/shophauz" onClick={() => handleNavigate("/shophauz")}  className="block hover:text-blue-500">Shop for rent in Hauz Khas</Link>
                      <Link to="/officecolony" onClick={() => handleNavigate("/officecolony")}  className="block hover:text-blue-500">Office Space for rent in Defence Colony</Link>
                      <Link to="/officeokhla" onClick={() => handleNavigate("/officeokhla")}  className="block hover:text-blue-500">Office Space for rent in Okhla Phase 1</Link>
                      <Link to="/officegreater" onClick={() => handleNavigate("/officegreater")}  className="block hover:text-blue-500">Office Space for rent in Greater Kailash</Link>
                      <Link to="/officenehru" onClick={() => handleNavigate("/officenehru")}  className="block hover:text-blue-500">Office Space for rent in Nehru Place</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Blog Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdown('blog')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="cursor-pointer hover:text-[#00ccff] focus:text-[#00ccff]0 flex items-center" aria-haspopup="true">
                Blog <GoChevronDown />
              </button>
              {openDropdown === 'blog' && (
                <div className="absolute top-full mt-2 bg-white text-black w-48 p-2 z-40 shadow-lg">
                  <Link to="/blog" onClick={() => handleNavigate("/blog")} className="block hover:text-blue-500">Blog</Link>
                  <Link to="/gallery" onClick={() => handleNavigate("/gallery")} className="block hover:text-blue-500">Gallery</Link>
                  <Link to="/website" onClick={() => handleNavigate("/website")} className="block hover:text-blue-500">Web Stories</Link>
                </div>
              )}
            </div>

            <Link to="/contact" onClick={() => handleNavigate("/contact")} className="hover:text-[#00ccff] focus:text-[#00ccff]">Contact</Link>

            <a
              href="https://wa.me/9310005914"
             
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-green-500 hover:text-green-400"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span className="text-sm font-semibold text-white hover:text-[#00ccff] focus:text-[#00ccff]">+91-9310005914</span>
            </a>

            <Link to="/search?location=Noida" onClick={() => handleNavigate("/search?location=Noida")} className="bg-[#00ccff] text-black font-semibold px-4 py-2 rounded ">
              Noida
            </Link>
          </div>
        </div>

        {/* Mobile Slide Menu */}
        <div className={`fixed top-0 right-0 h-full w-screen bg-black text-white z-50 p-6 transform transition-transform duration-300 ease-in-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
          <div className="flex justify-between items-center mb-6">
            <Link to="/" onClick={closeMenu}  className="overflow-hidden inline-block w-55   md:w-95  xl:w-40 ">
              <img src="/gold2.jpg" className="w-full h-full " alt="Logo" />
            </Link>
            <button onClick={closeMenu} className="text-white" aria-label="Close menu">
              <FaTimes className='text-[35px] md:text-[70px] xl:text-[35px]'   />
            </button>
          </div>

          <div className="space-y-4 md:space-y-5 text-base md:text-3xl">
            <Link to="/search" onClick={() => handleNavigate("/search")}  className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Search Property</Link>
            <Link to="/about" onClick={() => handleNavigate("/about")}  className="block  hover:text-[#00ccff] focus:text-[#00ccff]">About Us</Link>

            <details className="text-white">
              <summary className="cursor-pointer cursor-pointer hover:text-[#00ccff] focus:text-[#00ccff]">Blog</summary>
              <div className="pl-4 mt-2 space-y-1 md:space-y-5  text-sm md:text-3xl">
                <Link to="/blog" onClick={() => handleNavigate("/blog")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Blog</Link>
                <Link to="/gallery" onClick={() => handleNavigate("/gallery")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Gallery</Link>
                <Link to="/website" onClick={() => handleNavigate("/website")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Web Stories</Link>
              </div>
            </details>

            <details className="text-white">
              <summary className="cursor-pointer cursor-pointer hover:text-[#00ccff] focus:text-[#00ccff]">Company</summary>
              <div className="pl-4 mt-2 md:space-y-5  text-sm md:text-3xl">
                <p className="text-white">Buy Commercial</p>
                <Link to="/buyoffice"  onClick={() => handleNavigate("/buyoffice")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Buy Office in Nehru Place</Link>
                <Link to="/shopsale"  onClick={() => handleNavigate("/shopsale")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Shop for sale in Lajpat Nagar 2</Link>

                <p className="text-white mt-2">Lease Commercial</p>
                <Link to="/shopsouth"  onClick={() => handleNavigate("/shopsouth")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Shop for rent in South Ex Part 1</Link>
                <Link to="/shoplajpat"  onClick={() => handleNavigate("/shoplajpat")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Shop for rent in Lajpat Nagar 2</Link>
                <Link to="/shopgreater"  onClick={() => handleNavigate("/shopgreater")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Shop for rent in Greater Kailash 2</Link>
                <Link to="/shophauz"  onClick={() => handleNavigate("/shophauz")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Shop for rent in Hauz Khas</Link>
                <Link to="/officecolony"  onClick={() => handleNavigate("/officecolony")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Office Space for rent in Defence Colony</Link>
                <Link to="/officeokhla"  onClick={() => handleNavigate("/officeokhla")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Office Space for rent in Okhla Phase 1</Link>
                <Link to="/officegreater"  onClick={() => handleNavigate("/officegreater")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Office Space for rent in Greater Kailash</Link>
                <Link to="/officenehru"  onClick={() => handleNavigate("/officenehru")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Office Space for rent in Nehru Place</Link>
              </div>
            </details>

            <Link to="/contact"  onClick={() => handleNavigate("/contact")} className="block  hover:text-[#00ccff] focus:text-[#00ccff]">Contact</Link>

            <a
              href="https://wa.me/9310005914"
              
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-green-500 hover:text-green-400  text-sm md:text-3xl"
            >
              <FaWhatsapp className=" text-sm md:text-4xl" />
              <span className="  font-semibold text-white  hover:text-[#00ccff] focus:text-[#00ccff]">+91-9310005914</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Floating Icons */}
      <div className="fixed bottom-4 right-5 flex flex-col items-center space-y-3 md:space-y-9 z-50">
        <a
          href="https://wa.me/9310005914"
         
          rel="noopener noreferrer"
          className="text-green-500 text-3xl md:text-7xl lg:text-3xl hover:text-green-400"
        >
          <FaWhatsapp />
        </a>

        {/* Scroll to Top */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-white text-5xl md:text-7xl  lg:text-5xl   rounded-full border-8  border-double border-white bg-blue-500 p-2 animate-bounce" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
