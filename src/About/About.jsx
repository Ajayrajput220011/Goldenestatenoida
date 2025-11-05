import React from 'react';
import About3 from './About3';
import About2 from './About2';
import { FaAward, FaBuilding, FaHome, FaSmile } from 'react-icons/fa';
import { FaComputer } from "react-icons/fa6";
import { BsFillBuildingsFill } from "react-icons/bs";
import { FaUsersLine } from "react-icons/fa6";
import About4 from './About4';
import About6 from './About6';
import About5 from './About5';

const About = () => {
  return (
    <div className=" mt-22  md:mt-36 lg:mt-19">
      <About2 />
      <About3 />

      {/* Years of Excellence Section */}
      <div className="max-w-1xl mx-auto py-12 px-3  bg-blue-800 text-black">
        {/* Heading */}
        <h1 className="text-2xl text-white sm:text-3xl lg:text-white md:text-3xl lg:text-2xl font-bold text-center mb-10 uppercase">
          Years of Excellence
        </h1>

        {/* Grid of Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 text-center sm:text-left">
          {/* Item 1 */}
          <div className="flex items-center gap-4 p-6  rounded-lg bg-white bg-opacity-10 backdrop-blur-sm">
            <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
                      <FaAward className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
                      </span>
           
            <div>
              <p className="text-xl md:text-3xl lg:text-xl font-bold">37</p>
              <p className="text-lg md:text-4xl lg:text-lg  font-semibold uppercase">Years of Excellence</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-center gap-4 p-6  rounded-lg bg-white bg-opacity-10 backdrop-blur-sm">
              <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
                      <FaComputer className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
                      </span>
            <div>
              <p className="text-xl md:text-3xl lg:text-xl font-bold">4</p>
              <p className="text-lg md:text-4xl lg:text-lg  font-semibold uppercase">Prime Offices in India</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex items-center gap-4 p-6  rounded-lg bg-white bg-opacity-10 backdrop-blur-sm">
            <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
                      <FaBuilding className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
                      </span>
            <div>
              <p className="text-xl md:text-3xl lg:text-xl font-bold">60,000+</p>
              <p className="text-lg md:text-4xl lg:text-lg  font-semibold uppercase">Property Listed</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="flex items-center gap-4 p-6  rounded-lg bg-white bg-opacity-10 backdrop-blur-sm">
            <span className='bg-black p-2  rounded-md border-double border-8 md:border-15 lg:border-8 border-white shadow-md shadow-black'> 
                      <FaUsersLine  className=" text-3xl md:text-6xl lg:text-3xl   text-white" />
                      </span>
            <div>
              <p className="text-xl md:text-3xl lg:text-xl font-bold">25,000+</p>
              <p className="text-lg md:text-4xl lg:text-lg  font-semibold uppercase">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <About5 />
      <About4 />
      <About6 />
    </div>
  );
};

export default About;
