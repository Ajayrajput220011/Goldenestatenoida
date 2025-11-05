import React from 'react';

const Buynow = () => {
  // Array of background image paths
  const images = [
    '/ar50.jpg',
    '/ar39.jpg',
    '/ar44.jpg',
    '/ar48.jpg',
  ];

  return (
    <div className='  mt-18 md:mt-33 lg:mt-18 xl:mt-19 py-3'>
    <div className="relative w-full  h-40 lg:h-[300px] overflow-hidden">
      {/* Multiple background images in a row */}
      <div className="flex w-full h-full">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Blog Image ${index + 1}`}
            className="w-1/4 h-full "
          />
        ))}
      </div>

      {/* Blue overlay */}
      <div className="absolute inset-0 bg-[rgba(0,0,255,0.4)] bg-opacity-70"></div>

      {/* Centered text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-white text-4xl md:text-6xl lg:text-4xl font-bold relative">
          Blog
          <span className="block w-16 h-0.5 mt-2 md:h-2 md:w-20   md:mt-5   lg:w-16 lg:h-0.5 lg:mt-2 bg-white mx-auto"></span>
        </h1>
      </div>
    </div>
    </div>
  );
};

export default Buynow;
