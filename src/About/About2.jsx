import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const About2 = () => {
  const images = [
    '/ar21.jpg',
    '/ar76.jpg',
    '/ar73.jpg',
  ];

  return (
    <div className="relative w-full overflow-hidden z-10">
      {/* Floating Text Above Slider */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white z-20 text-center px-4">
        <div className="flex items-center justify-center mb-4  text-4xl lg:text-xl md:text-2xl">
          <div className="w-12 h-1 bg-blue-800"></div>
          <h1 className="mx-4 text-2xl sm:text-3xl md:text-5xl  font-bold">About Us</h1>
          <div className="w-12 h-1 bg-blue-800"></div>
        </div>
        <h1 className="text-[1.6rem]  md:text-4xl  font-bold">Backed by 220+ professionals and 30+ years of experience,</h1>
        <h1 className="text-[1.6rem] md:text-4xl  font-bold mt-2">we deliver trusted solutions</h1>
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

export default About2;
