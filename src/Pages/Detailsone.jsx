import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import properties from '../Pages/dataone';
import { FaArrowLeft } from 'react-icons/fa';
import BlogCard from './BlogCard';
import Blogslider from './Blogslider';

const Detailsone = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((item) => String(item.id) === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!property) {
    return (
      <div className="text-center mt-10  text-red-600 text-2xl">
        Property not found.
      </div>
    );
  }

  return (
    <>
      <div className="w-full lg:max-w-7xl mx-auto mt-25 md:mt-40 lg:mt-24 p-2 px-3 lg:p-4 bg-white ">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-lg md:text-3xl lg:text-lg gap-2 text-white bg-blue-700 px-4 py-2 rounded hover:bg-blue-800"
        >
          <FaArrowLeft /> Back
        </button>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Section */}
          <div className="  w-full lg:w-7xl space-y-5 border-2 border-blue-500 p-2 rounded">
           <h1 className="text-lg  md:text-3xl lg:text-lg font-bold text-gray-900  text-justify">
  {property.title}
</h1>


            <div className="w-full overflow-hidden rounded-lg">
              <img
                src={property.image1}
                alt="Property"
                className="w-full h-[35vh] md:h-[50vh] lg:h-[70vh] transform transition-transform duration-300 ease-in-out hover:scale-110   "
                onError={(e) => (e.target.src = '/default.jpg')}
              />
            </div>

            <div className="flex items-center justify-between w-full mt-[1px]">
  <div className="w-35 md:w-80 lg:w-60 ml-[-0px]">
    <img
      src={property.logo}
      alt="Logo"
      className="w-full h-auto "
      onError={(e) => (e.target.src = '/default.jpg')}
    />
  </div>
  <div className="text-gray-800 font-medium text-right text-md md:text-4xl lg:text-sm">
    {property.data}
  </div>
</div>


            <div className=" text-md  md:text-2xl lg:text-[1rem] text-justify  space-y-3">
              <p>{property.information}</p>
              <p>{property.information2}</p>
              <p>{property.information3}</p>
            </div>

            <h2 className="text-xl font-bold mt-4">{property.heading}</h2>
            <p className=" text-md md:text-2xl  lg:text-[1rem] text-justify mt-2">{property.information4}</p>

            <div className="w-full overflow-hidden rounded-lg ">
              <img
                src={property.image2}
                alt="Property"
                className="w-full h-[35vh] md:h-[50vh] lg:h-[70vh]  transform transition-transform duration-300 ease-in-out hover:scale-110  rounded-lg mt-2"
                onError={(e) => (e.target.src = '/default.jpg')}
              />
            </div>

            <div className=" text-md md:text-2xl lg:text-[1rem] text-justify space-y-3 mt-3">
              <p>{property.information5}</p>
              <p>{property.information6}</p>
              <p>{property.information7}</p>
              <p>{property.information8}</p>
              <p>{property.information9}</p>
            </div>

            <h2 className="text-xl font-bold mt-5">{property.heading1}</h2>
            <div className=" text-md  md:text-2xllg:text-[1rem] text-justify mt-2 space-y-3">
              <p>{property.information10}</p>
              <p>{property.information11}</p>
            </div>

            <h2 className="text-xl font-bold mt-5">{property.heading2}</h2>
            <div className=" text-md md:text-2xl lg:text-[1rem] text-justify mt-2 space-y-3">
              <p>{property.information12}</p>
              <p>{property.information13}</p>
              <p>{property.information14}</p>
              <p>{property.information15}</p>
              <p>{property.information16}</p>
              <p className="text-blue-600   text-md md:text-3xl lg:text-[1rem]">
                <strong className="text-black  text-md md:text-3xl lg:text-[1rem]">Also Read:</strong> {property.main}
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="lg:w-full">
            <BlogCard />
          </div>
        </div>
      </div>

      <Blogslider />
    </>
  );
};

export default Detailsone;
