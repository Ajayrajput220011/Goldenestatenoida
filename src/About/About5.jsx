import React from 'react';
import { FaBuilding, FaChartLine, FaHandshake } from 'react-icons/fa';

const About5 = () => {
  return (
    <div className=" py-8 px-3 lg:px-5">
      {/* Section Heading */}
      <div className="mb-4">
        <h2 className="font-semibold flex items-center">
          <div className="w-10 h-1 bg-blue-700"></div>
          <span className="text-blue-700 ml-2 text-3xl md:text-5xl lg:text-2xl">GOLDEN ESTATE</span>
        </h2>
        <h1 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4 ">About GOLDEN ESTATE</h1>
      </div>

      {/* Cards + Image Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cards */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-10 border-2 border-blue-500"></div>
              <h2 className="  text-[1.2rem]  md:text-3xl lg:text-[1.2rem] font-semibold mb-4   uppercase">Responsibility Toward Clients and Customers</h2>
            </div>
            <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug">
             At GOLDEN ESTATE, we are fully committed to protecting the interests of our clients with utmost integrity. We do not tolerate any form of misrepresentation, concealment of facts, or exaggeration. Hiding any personal interest in a property goes against our policy. We neither recommend services for personal gain nor accept any under-the-table transactions.
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-10 border-2 border-blue-500"></div>
              <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4 uppercase">Responsibility to the Public</h2>
            </div>
            <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug">
              At GOLDEN ESTATE, we do not deny services on the basis of any form of discrimination. We provide clients with competent and reliable services strictly within our professional scope. We do not engage in false or misleading advertising. In the event of any violation, we fully cooperate with investigative authorities.
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/3 rounded-lg overflow-hidden">
          <img
            src="/owner.jpg"
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-md transform transition-transform duration-300 ease-in-out hover:scale-110 "
          />
        </div>
      </div>

      {/* Competence Section */}
      <div className="mt-8">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-10 border-2 border-blue-500"></div>
          <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4 uppercase">Skilled and Knowledgeable Service</h2>
        </div>
        <p className="text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug">
          In the real estate sector, competence refers to a professional's expertise in the specific area in which they are engaged — such as real estate brokerage, appraisal, counseling, property management, international real estate, commercial brokerage, auctions, or real estate syndication. If legal advice or services are required in any situation, it is recommended to consult an appropriate legal expert.
        </p>
      </div>
    </div>
  );
};

export default About5;
