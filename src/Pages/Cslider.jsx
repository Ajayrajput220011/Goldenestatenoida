import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const Cslider = () => {
  const images = [
    '/ar93.jpg',
    '/ar85.jpg',
    '/ar89.jpg',
  ];

  return (
    <div className="relative w-full mt-19 overflow-hidden z-10">
      {/* Floating Text Above Slider */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white z-20 text-center px-4">
        <div className="flex items-center justify-center mb-4  text-4xl lg:text-xl md:text-2xl">
          <div className="w-12 h-1 bg-blue-800"></div>
          <h1 className="mx-4 text-2xl md:text-5xl lg:text-2xl font-bold">Career</h1>
          <div className="w-12 h-1 bg-blue-800"></div>
        </div>
        <h1 className="text-[1.6rem] md:text-4xl lg:text-5xl font-bold">An Exceptional opportunity to </h1>
        <h1 className="text-[1.6rem] md:text-4xl lg:text-5xl font-bold mt-2">develop and leave a lasting impact.</h1>
      </div>

      {/* Swiper Slider */}
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        modules={[Autoplay]}
        className="w-full h-[300px] md:h-[400px] lg:h-[400px] z-10"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Cslider;
