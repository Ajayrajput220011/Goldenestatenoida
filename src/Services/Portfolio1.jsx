import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import {Link} from 'react-router-dom'
 // Replace with your actual image path

const Portfolio1 = () => {
  return (
    <div className=" text-white py-10  m-2 ">
      <div className="max-w-1xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Image */}
        <div className="w-full lg:w-1/2">
          <img
            src='/ar96.jpg'
            alt="Consultation"
           
            className="w-full h-auto "
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2 space-y-5 ">
         <h2 className="font-semibold mb-2 flex items-center">
            <div className="w-10 h-1 bg-blue-700"></div>
            <span className="text-blue-700 ml-2 text-2xl md:text-5xl lg:text-2xl">Portfolio Management</span>
          </h2>
          <h2 className="text-2xl md:text-4xl lg:text-2xl text-black font-bold">Insight & in-depth expertise
</h2>
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
           Amit Kumar’s real estate and portfolio management team provides accurate & complete data as well as timely insights & in-depth expertise into real estate holdings, allowing clients to minimize risks, build a powerful strategy and make informed business decisions. We manage tenant and landlord interactions, keep track of critical dates, due payments & profitable opportunities for your real estate portfolio, helping you avoid unrealized savings & hidden inefficiencies and leaving your institution free to focus on its core business objectives. <br /> <br />
         We also acknowledge the fact that effective real estate & portfolio management is not possible without proper technology in place. At Buniyad, we have heavily & continually invested in latest technology solutions as well as regular employee training sessions to provide a comprehensive approach to portfolio management for our clients.
          </p>

          <Link to="/contact"
            className="flex  text-lg md:text-3xl lg:text-lg inline-block  rounded items-center gap-2 bg-blue-800  text-white px-6 py-3"
            
          >   
Connect with us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Portfolio1;
