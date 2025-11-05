import React from 'react';

import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
const UsefulLinks = () => {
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
  <div className='bg-white text-black items-center '>
    <h2 className='text-center text-blue-600 text-2xl md:text-4xl lg:text-2xl pt-5 font-serif font-bold'>Direct Links</h2>
 <h1 className='text-center text-2xl  md:text-3xl xl:text-3xl   py-2 font-serif font-bold'>Useful links to search properties in</h1>
       
    <div className="bg-white w-full text-black grid grid-cols-1  lg:grid-cols-2 gap-4 lg:p-4 place-items-center">
      
       
      <div className='xl:border-b-5 border-blue-500 w-full h-auto xl:h-90 p-2 xl:p-8'>
        <h1 className="text-xl md:text-4xl lg:text-xl text-blue-500 font-serif font-semibold mb-2 ">SERVICES</h1>
        <ul className="list-disc list-inside font-serif text-[0.9rem] md:text-3xl lg:text-lg">
          <li><Link to="/leasing" onClick={() => handleNavigate("/leasing")} className="hover:underline">Leasing & Management</Link></li>
          <li><Link to="/portfolio" onClick={() => handleNavigate("/portfolio")} className="hover:underline">Real Estate Portfolio Management</Link></li>
          <li><Link to="/developer" onClick={() => handleNavigate("/developer")} className="hover:underline">Developers Services</Link></li>
          <li><Link to="/Invesment" onClick={() => handleNavigate("/Invesment")} className="hover:underline">Investment & Land Acquisitions</Link></li>
        </ul>
      </div>

      <div className='xl:border-l-5 border-blue-500 w-full   h-auto xl:h-90  p-2 xl:p-8'>
        <h1 className="text-xl md:text-4xl lg:text-xl text-blue-500 font-serif font-semibold mb-2 ">BUY INDUSTRIAL PROPERTY</h1>
        <ul className="list-disc list-inside font-serif text-[0.9rem] md:text-3xl lg:text-lg">
          <li><Link to="/bysector7" onClick={() => handleNavigate("/bysector7")} className="hover:underline">Buy Industrial Property in Noida 7</Link></li>
          <li><Link to="/bysector6" onClick={() => handleNavigate("/bysector6")} className="hover:underline">Buy Industrial Property in Noida 6</Link></li>
          <li><Link to="/bysector4" onClick={() => handleNavigate("/bysector4")} className="hover:underline">Buy Industrial Property in Noida 4</Link></li>
          <li><Link to="/bysector3" onClick={() => handleNavigate("/bysector3")} className="hover:underline">Buy Industrial Property in Noida 3</Link></li>
          <li><Link to="/bysector2" onClick={() => handleNavigate("/bysector2")} className="hover:underline">Buy Industrial Property in Noida 2</Link></li>
        </ul>
      </div>

      <div className='xl:border-r-5 border-blue-500 w-full h-auto xl:h-90 p-2  xl:p-8'>
        <h1 className="text-xl md:text-4xl lg:text-xl text-blue-500 font-serif font-semibold mb-2 ">LEASE INDUSTRIAL PROPERTY</h1>
        <ul className="list-disc list-inside font-serif  text-[0.9rem] md:text-3xl lg:text-lg">
          <li><Link to="/leasesectir2" onClick={() => handleNavigate("/leasesectir2")} className="hover:underline">Industrial Property for Lease in Noida Sector 2</Link></li>
          <li><Link to="/leasesectir80" onClick={() => handleNavigate("/leasesectir80")} className="hover:underline"> Industrial Property for Lease in Noida Sector 80</Link></li>
          <li><Link to="/leasesectir63" onClick={() => handleNavigate("/leasesectir63")} className="hover:underline">Industrial Property for Lease in Noida Sector 63</Link></li>
          <li><Link to="/leasesectir8" onClick={() => handleNavigate("/leasesectir8")} className="hover:underline">Industrial Property for Lease in Noida Sector 8</Link></li>
          <li><Link to="/leasesectir7" onClick={() => handleNavigate("/leasesectir7")} className="hover:underline">Industrial Property for Lease in Noida Sector 7</Link></li>
          <li><Link to="/leasesectir1" onClick={() => handleNavigate("/leasesectir1")} className="hover:underline">Industrial Property for Lease in Noida Sector 1</Link></li>
          <li><Link to="/leasesectir4" onClick={() => handleNavigate("/leasesectir4")} className="hover:underline">Industrial Property for Lease in Noida Sector 4</Link></li>
          <li><Link to="/leasesectir3" onClick={() => handleNavigate("/leasesectir3")} className="hover:underline">Industrial Property for Lease in Noida Sector 3</Link></li>
          
        </ul>
      </div>

      <div className= 'xl:border-t-5 border-blue-500 w-full   h-auto xl:h-90  p-2 xl:p-8'>
        <h1 className="text-xl md:text-4xl lg:text-xl text-blue-500 font-serif font-semibold mb-2 ">PRE-LEASE INDUSTRIAL PROPERTY</h1>
        <ul className="list-disc list-inside font-serif text-lg">
          
        </ul>
      </div>
    </div>
    </div>
  );
};

export default UsefulLinks;
