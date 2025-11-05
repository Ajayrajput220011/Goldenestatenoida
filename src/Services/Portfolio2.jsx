import React from 'react';
import { FaBuilding, FaChartLine, FaHandshake } from 'react-icons/fa';

const Portfolio2 = () => {
  return (
    <div className=" py-8   px-3 xl:px-16">
      {/* Section Heading */}
      <div className="mb-4">
        <h2 className="font-semibold flex items-center">
          <div className="w-10 h-1 bg-blue-700"></div>
          <span className="text-blue-700 ml-2 text-4xl  md:text-5xl lg:text-4xl">Culture</span>
        </h2>
        <h1 className="text-3xl md:text-4xl  lg:text-3xl font-semibold mt-2 ml-10">Company Ethics</h1>
      </div>

      {/* Cards + Image Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cards */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-10 border-2 border-blue-500"></div>
              <h2 className="text-base text-[1.2rem] md:text-4xl lg:text-[1.2rem] font-semibold uppercase">Duty to Clients and Customers</h2>
            </div>
            <p className="text-gray-600 mt-2  text-base md:text-3xl lg:text-lg text-justify">
              At Ajay, our top priority is to protect the best interests of the client. No misrepresentation, exaggeration, or hiding facts about the property at hand is tolerated. We never disclose any personal interest in a property. No recommending services for a kickback or collecting money under the table is accepted.
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-10 border-2 border-blue-500"></div>
              <h2 className="text-base text-[1.2rem] md:text-4xl lg:text-[1.2rem] font-semibold uppercase">Duties to the Public</h2>
            </div>
            <p className="text-gray-600 mt-2 text-base md:text-3xl lg:text-lg text-justify">
              No services are denied at Ajay on the basis of discrimination. We provide clients with competent services only within a Realtor's profession of scope. We don’t indulge in false or misleading advertisement. Full cooperation is provided with the board's investigative proceedings if charged with a violation.
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/3">
          <img
            src="/ar35.jpg"
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </div>

      {/* Competence Section */}
      <div className="mt-8">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-10 border-2 border-blue-500"></div>
          <h2 className="text-base text-[1.2rem] md:text-4xl lg:text-[1.2rem] font-semibold uppercase">Competence</h2>
        </div>
        <p className="text-gray-600 text-lg  md:text-3xl lg:text-lg text-justify">
          In real estate practice, competence relates to the expertise of a practitioner engaged in a specific field of real estate, such as real estate brokerage, real estate appraisal, real estate counseling, property management, international real estate, commercial real estate brokerage, real estate auction and real estate syndication. Legal counsel should be recommended when legal advice or service is needed.
        </p>
      </div>
    </div>
  );
};

export default Portfolio2;
