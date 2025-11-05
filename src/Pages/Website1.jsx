import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoCloseSharp } from "react-icons/io5";
import { IoPaperPlaneSharp } from "react-icons/io5";
import 'swiper/css';
import 'swiper/css/navigation';



const imageSlides = [
  {
    heading: "Standard Deduction Limit Hike",
    title: "title 1",
    images: ["/ar25.jpg", "/ar26.jpg", "/ar27.jpg"],
    description:
      "Among the key expectations is a possible increase in the standard deduction limit from the existing Rs 50,000 under the old income tax regime.",
    link: "/",
  },
  {
    heading: "Capital Gain Reforms",
    title: "title 2",
    images: ["/ar28.jpg", "/ar29.jpg", "/ar30.jpg"],
    description:
      "Revised rules expected to simplify long-term capital gains with uniform holding period norms.",
    link: "/",
  },
   {
    heading: "Standard Deduction Limit Hike",
    title: "title 3",
    images: ["/ar31.jpg", "/ar32.jpg", "/ar33.jpg"],
    description:
      "Among the key expectations is a possible increase in the standard deduction limit from the existing Rs 50,000 under the old income tax regime.",
    link: "/",
  },
  {
    heading: "Capital Gain Reforms",
    title: "title 3",
    images: ["/ar34.jpg", "/ar35.jpg", "/ar36.jpg"],
    description:
      "Revised rules expected to simplify long-term capital gains with uniform holding period norms.",
    link: "/",
  },
   {
    heading: "Standard Deduction Limit Hike",
    title: "title 5",
    images: ["/ar7.jpg", "/ar8.jpg", "/ar9.jpg"],
    description:
      "Among the key expectations is a possible increase in the standard deduction limit from the existing Rs 50,000 under the old income tax regime.",
    link: "/",
  },
  {
    heading: "Capital Gain Reforms",
    title: "title 6",
    images: ["/ar10.jpg", "/ar11.jpg", "/ar12.jpg"],
    description:
      "Revised rules expected to simplify long-term capital gains with uniform holding period norms.",
    link: "/",
  },
   {
    heading: "Standard Deduction Limit Hike",
    title: "title 7",
    images: ["/ar13.jpg", "/ar14.jpg", "/ar15.jpg"],
    description:
      "Among the key expectations is a possible increase in the standard deduction limit from the existing Rs 50,000 under the old income tax regime.",
    link: "/",
  },
  {
    heading: "Capital Gain Reforms",
    title: "title 8",
    images: ["/ar16.jpg", "/ar17.jpg", "/ar18.jpg"],
    description:
      "Revised rules expected to simplify long-term capital gains with uniform holding period norms.",
    link: "/",
  },
   {
    heading: "Standard Deduction Limit Hike",
    title: "title 9",
    images: ["/ar19.jpg", "/ar20.jpg", "/ar21.jpg"],
    description:
      "Among the key expectations is a possible increase in the standard deduction limit from the existing Rs 50,000 under the old income tax regime.",
    link: "/",
  },
  {
    heading: "Capital Gain Reforms",
    title: "title 10",
    images: ["/ar22.jpg", "/ar23.jpg", "/ar24.jpg"],
    description:
      "Revised rules expected to simplify long-term capital gains with uniform holding period norms.",
    link: "/",
  },
];

const Website1 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [modalHeading, setModalHeading] = useState('');
  const [modalTitle, setModalTitle] = useState('');
  const [modalDescription, setModalDescription] = useState('');
  const [modalLink, setModalLink] = useState('');

  const openSlider = (item) => {
    const validImages = item.images.filter((img) => img && img !== '/');
    setSelectedImages(validImages);
    setModalHeading(item.heading);
    setModalTitle(item.title);
    setModalDescription(item.description);
    setModalLink(item.link);
    setIsOpen(true);
  };

  const closeSlider = () => setIsOpen(false);

  return (
   <div className=" mt-8 max-w-1xl mx-auto">
         <div className="text-2xl  md:text-5xl lg:text-2xl font-bold mb-6 bg-gray-100 text-gray-800 p-2">Know Your Location</div>
   
         {/* Grid Layout */}
         <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-4 gap-6">
           {imageSlides.map((item, index) => (
             <div
               key={index}
               onClick={() => openSlider(item)}
               className="cursor-pointer rounded-lg overflow-hidden shadow-md bg-white hover:shadow-xl transition duration-300"
             >
               <div className='overflow-hidden'>
               <img
                 src={item.images[0]}
                 alt={item.title}
                 className="w-full h-80 md:h-100 lg:h-80  hover:scale-125 transition duration-1000"
               />
               </div>
               <div className="p-2 text-center border-b-7
               md:border-b-15 lg:border-b-7 border-blue-800">
                 <h3 className="text-xl md:text-4xl lg:text-xl font-semibold text-black truncate">{item.heading}</h3>
               </div>
             </div>
           ))}
         </div>
   
         {/* Fullscreen Swiper Modal */}
         {isOpen && (
           <div className="fixed inset-0 z-100   bg-black/80 bg-opacity-40 backdrop-blur-2xl flex items-center justify-center">
   
             <div className="relative    w-100 md:w-2xl lg:w-100 p-5 px-2">
               
               <button
                 onClick={closeSlider}
                 className="absolute top-18 ml-2   text-white text-2xl md: text-4xl lg:text-2xl z-50 hover:scale-110 transition"
                 title="Close"
               >
                 <IoCloseSharp />
               </button>
               
               
   
               <button className="swiper-button-prev-custom absolute left-[-40px] top-1/2 transform -translate-y-1/2 z-10 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-800">
                 <FaChevronLeft size={20} />
               </button>
               <button className="swiper-button-next-custom absolute right-[-40px] top-1/2 transform -translate-y-1/2 z-10 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-800">
                 <FaChevronRight size={20} />
               </button>
   
               <Swiper
                 modules={[Navigation,Autoplay]}
                 navigation={{
                   nextEl: '.swiper-button-next-custom',
                   prevEl: '.swiper-button-prev-custom',
                 }}
                 pagination={{ clickable: true }}
                 autoplay={{ delay: 5000, disableOnInteraction: false }}
                 speed={1500}
                 spaceBetween={30}
                 className="rounded mt-10"
               >
                 {selectedImages.map((img, idx) => (
                   <SwiperSlide key={idx}>
                     <div className="flex flex-col   h-[75vh] md:h-[70vh] lg:h-[75vh] xl:h-[73vh] bg-blue-500 items-center justify-center text-white overflow-hidden">
                       <div className="relative w-full h-full md:h-full lg:h-[40vh] overflow-hidden" >
     <img
       src={img}
       alt={`Slide ${idx}`}
       className="w-full h-full"
     />
   
     {/* Overlay with logo and icon */}
     <div className="absolute top-[-45px]  md:top-[-10px] lg:top-[-40px] left-45 md:left-53 lg:left-26 h-12 flex items-center gap-4  text-whie p-2 ">
        <img src="/gold10.jpg" alt="Logo"  className="w-35 md:w-90 lg:w-55  mt-25 "  />
                <a href="#" className="text-2xl md:text-5xl lg:text-2xl mt-30 ">
                  <IoPaperPlaneSharp />
                </a>
      </div>
   </div>
   
                       <div className=" text-center bg-blue-700  text-black border-b-8 border-white">
                         <h3 className="text-xl md:text-4xl lg:text-xl font-bold  p-1 md:p-4 lg:p-1 bg-white">{modalHeading}</h3>
                         <p className=" text-md  md:text-3xl lg:text-lg max-w-2xl text-justify px-3 py-2 text-white  mx-auto">{modalDescription}</p>
                         <a
                           href={modalLink}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="inline-block my-2 md:my-4 lg:my-2 rounded  w-55  md:w-60 lg:w-50  p-2 bg-black  text-white  text-xl
                           md:text-2xl lg:text-xl"
                         >
                           
   GOLDEN ESTATE . IN
                         </a>
                       </div>
                     </div>
                   </SwiperSlide>
                 ))}
               </Swiper>
             </div>
           </div>
         )}
    

      {/* Additional Sections */}
      
    </div>
  );
};

export default Website1;
