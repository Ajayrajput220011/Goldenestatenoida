import React from 'react';
import { Link } from 'react-router-dom';
import data from '../Pages/jobdata.jsx';

const Jobs = () => {
  const cards = data.slice(0, 4); // First 4 job listings

  return (
    <>
      <div className="px-3 lg:px-8 py-6">
        <h2 className="text-lg  md:text-3xl lg:text-xl font-medium text-justify text-black mb-2  md:mb-5 lg:mb-2">
          Imagine working at a company that is revolutionizing the world of commercial real estate.
        </h2>

        <div className="flex items-center mb-4">
          <div className="w-8 sm:w-10 h-1 bg-blue-700"></div>
          <h2 className=" text-[1.7rem] md:text-5xl lg:text-3xl font-bold text-blue-700 ml-3">Jobs at GOLDEN ESTATE</h2>
        </div>

        <h3 className=" text-[1.4rem] lg:text-2xl md:text-4xl lg:text-3xl font-bold text-black mb-6">
          Exciting Job Opportunities Await
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {cards.map((job) => (
            <div
              key={job.id}
              className="rounded  border-1 border-blue-700 overflow-hidden shadow hover:shadow-2xl transition bg-white p-4 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg md:text-4xl lg:text-lg font-bold mb-1">{job.title}</h3>
                <p className="text-sm md:text-3xl  lg:text-sm text-gray-600 mb-2">{job.location}</p>
                <p className="text-sm  md:text-3xl lg:text-sm text-gray-800 text-justify">{job.description}</p>
              </div>

              <Link
                to={`/jobDetails/${job.id}`}
                className=" text-lg md:text-3xl lg:text-lg mt-4 w-30 md:w-45 lg:w-30 inline-block bg-blue-700 text-white px-4 py-2  md:px-4 md:py-3 lg:px-4 lg:py-2 rounded hover:bg-blue-800 text-center"
              >
                View More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Jobs;
