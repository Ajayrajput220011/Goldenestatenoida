import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import properties from '../compontes/data';
import Slider from '../compontes/Slider.jsx';
import Usefulllinks from './Usefulllinks.jsx';
import Location from './Location.jsx';
import Enq2 from './Enq2.jsx';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import {
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaWhatsapp,
} from 'react-icons/fa';

const Details = () => {
  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Safe navigate and scroll
  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((item) => String(item.id) === id);
  const similarProperties = properties.filter((item) => String(item.id) !== id).slice(0, 8);

  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTenure, setLoanTenure] = useState('');
  const [emiResult, setEmiResult] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!property) {
    return (
      <div className="text-center mt-10 text-red-600 text-2xl">
        Property not found.
      </div>
    );
  }

  const images = Object.entries(property)
    .filter(([key, value]) => key.startsWith('image') && value)
    .map(([_, value]) => value);

  const calculateEMI = () => {
    const P = parseFloat(loanAmount);
    const R = parseFloat(interestRate) / 12 / 100;
    const N = parseInt(loanTenure);

    if (isNaN(P) || isNaN(R) || isNaN(N) || P <= 0 || R <= 0 || N <= 0) {
      setEmiResult('Please enter valid positive values.');
      return;
    }

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    setEmiResult(`Monthly EMI: ₹${emi.toFixed(2)}`);
  };

  return (
    <div className='w-full overflow-hidden  mt-12 md:mt-25 lg:mt-7 xl:mt-8'>
      <div className="bg-blue-800 text-lg  text-justify  leading-snug md:text-3xl lg:text-2xl   py-2  md:py-5  lg:py-2 px-3   mt-11 lg:mt-14 text-white">
        <h1>{property.area} {property.top}</h1>
      </div>

    <div className="p-2 w-full max-w-full lg:max-w-1xl mx-auto">
  <div className="flex flex-col lg:flex-row items-start  text-justify lg:items-center gap-2 text-md md:text-3xl leading-snug   xl:text-3xl  lg:text-xl">
    <Link to="/" className="text-blue-600 hover:underline">
      Home
    </Link>
    <span className="hidden lg:inline-block"></span>
    <h1 className="text-gray-800">
      {property.heading} {property.id}
    </h1>
  </div>
</div>


      <div className=" text-black min-h-screen p-1 lg:p-4">
        <button
          className="mb-4 flex items-center py-2 px-5  text-lg md:text-3xl lg:text-lg rounded gap-2 bg-blue-700"
          onClick={() => navigate(-1)}  
        >
          <FaArrowLeft className="text-white" />
          <span className="text-white font-semibold ">Back</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-6   ">
          {/* Image Slider */}
          <div className="lg:w-[70%] w-full overflow-hidden">
            <div className="relative w-full mb-6 rounded-lg">
              <Swiper
                modules={[Navigation]}
                spaceBetween={10}
                slidesPerView={1}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                className="rounded "
              >
                {images.length > 0 ? (
                  images.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={img}
                        alt={`Property Image ${index + 1}`}
                        className="w-full h-96  rounded-lg"
                        onError={(e) => (e.target.src = '/default.jpg')}
                      />
                    </SwiperSlide>
                  ))
                ) : (
                  <SwiperSlide>
                    <img
                      src="/default.jpg"
                      alt="Default"
                      className="w-full h-96 rounded-lg"
                    />
                  </SwiperSlide>
                )}
              </Swiper>

              {/* Arrows */}
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute top-[470px] left-2 transform -translate-y-1/2 bg-blue-500 p-2 rounded-full shadow"
              >
                <FaChevronLeft className="text-xl text-white" />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute top-[470px] right-2 transform -translate-y-1/2 bg-blue-500 p-2 rounded-full shadow"
              >
                <FaChevronRight className="text-xl   text-white" />
              </button>
            </div>

            {/* Thumbnails */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className={`w-full h-32  rounded cursor-pointer ${
                      activeIndex === index ? 'border-blue-600 border-4' : ''
                    }`}
                    onClick={() => {
                      setActiveIndex(index);
                      swiperRef.current?.slideTo(index);
                    }}
                    onError={(e) => (e.target.src = '/default.jpg')}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Info Box */}
        <div className="w-full  lg:w-[40%] bg-white rounded p-1 lg:p-4 text-lg md:text-3xl  lg:text-lg space-y-4 ">
  <div className="flex  lg:flex-row">
    <strong className=" w-47 md:w-100 lg:w-40 text-gray-700">Property ID:</strong>
    <span>{property.id}</span>
  </div>
  <div className="flex  lg:flex-row">
    <strong className=" w-47 md:w-100 lg:w-40 text-gray-700">Property Type:</strong>
    <span>{property.title}</span>
  </div>
  <div className="flex  lg:flex-row">
    <strong className=" w-47 md:w-100 lg:w-40 text-gray-700">Built-up Area:</strong>
    <span>{property.area}</span>
  </div>
  <div className="flex  lg:flex-row">
    <strong className=" w-47 md:w-100 lg:w-40 text-gray-700">Transaction:</strong>
    <span>{property.transaction}</span>
  </div>
  <div className="flex  lg:flex-row">
    <strong className=" w-47 md:w-100 lg:w-40 text-gray-700">View on Map:</strong>
    <a
      href={property.viewmap}
      target=""
      rel="noopener noreferrer"
      className="text-blue-700 underline"
    >
      Click to View
    </a>
  </div>



            <div className="flex  text-[1rem] md:text-3xl  lg:text-[1.1rem] gap-4 pt-2">
              <Link to="/enquiry"  onClick={() => handleNavigate("/enquiry")}  className="px-4 py-2 bg-blue-800 text-white rounded">
                Request Site Visit
              </Link>
              <Link
                to="https://wa.me/9310005914"
               
                rel="noopener noreferrer"
                className="px-4 py-2 bg-green-500 text-white rounded flex items-center gap-2"
              >
                <FaWhatsapp  /> Quick Connect
              </Link>
            </div>
          </div>
        </div>

        {/* More Info Section */}
        <div className=" w-full bg-blue-800 overflow-hidden    lg:pl-4 py-4  mt-5  lg:mt-0 flex flex-col lg:flex-row">
          <div className="w-full text-white space-y-6">
            <h2 className="text-2xl md:text-4xl lg:text-2xl font-semibold md:pl-3 lg:pl-0 text-center md:text-left">Other Information</h2>
           <div className="w-full lg:w-lg grid grid-cols-2 md:grid-cols-3 gap-6 bg-white text-black p-4  text-lg md:text-3xl lg:text-xl">
              <div><div className="font-medium">Property Type</div><div>{property?.type || 'Plot'}</div></div>
              <div><div className="font-medium">Area</div><div>{property?.area || 'N/A'}</div></div>
              <div><div className="font-medium">Price</div><Link to="/enquiry"  onClick={() => handleNavigate("/enquiry")} className="text-blue-600 underline hover:text-blue-800">Enquiry Now</Link></div>
            </div>

            <div className="space-y-4 px-2">
              <div>
                <p className="font-semibold  text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Property Details:</p>
                <p className='text-justify  text-md md:text-3xl leading-snug  lg:text-[1.1rem]'>{property?.otherinformation || 'No additional info available.'}</p>
              </div>
              <div>
                <p className="font-semibold text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Key Features:</p>
                <ul className="list-disc pl-5">
                  {[...Array(6)].map((_, i) => (
                    <li className='text-md md:text-3xl leading-snug  lg:text-[1.1rem]   ' key={i}>{property[`keyfeatures${i + 1}`] || 'N/A'}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Strategic Advantages:</p>
                <p className='text-justify  text-md md:text-3xl leading-snug  lg:text-[1.1rem]'>{property?.strategicadvantages || 'N/A'}</p>
              </div>
              <div>
                <p className="font-semibold text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Nearby Amenities:</p>
                <ul className="list-disc pl-5">
                  {[...Array(6)].map((_, i) => (
                    <li className='text-md md:text-3xl leading-snug  lg:text-[1.1rem]' key={i}>{property[`nearbyamenities${i + 1}`] || 'N/A'}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Accessibility & Infrastructure:</p>
                <ul className="list-disc pl-5">
                  {[...Array(6)].map((_, i) => (
                    <li className='text-md md:text-3xl leading-snug  lg:text-[1.1rem]' key={i}>{property[`portertydetails${i + 1}`] || 'N/A'}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[1.6rem] md:text-4xl lg:text-2xl  text-center md:text-left mb-2 md:mb-5 lg:mb-2">Why Ajay Rajput?</p>
                <p className='text-justify px-1 text-md md:text-3xl leading-snug  lg:text-[1.1rem]' >{property?.whyash || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div className=" lg:w-1/1 xl:w-1/2 mt-6 lg:mt-0 px-2 lg:p-4">
            <Enq2 />
          </div>
        </div>

        <Location />

        {/* EMI Calculator */}
        <div className=" px-2 lg:p-6 max-w-1xl mx-auto mt-10 bg-white rounded text-xl  md:text-3xl lg:text-xl">
          <h2 className="text-3xl font-semibold mb-6">EMI Calculator</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block mb-1 font-medium">Loan Amount</label>
              <div className="flex border-2 border-blue-500 rounded">
                <span className=" bg-blue-500 px-3 py-2 text-white">₹</span>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full p-2 outline-none"
                  placeholder="e.g. 500000"
                />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Interest Rate (p.a.)</label>
              <div className="flex border-2 border-blue-500 rounded">
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full p-2 outline-none"
                  placeholder="e.g. 8"
                />
                <span className=" px-3 py-2  bg-blue-500  text-white">%</span>
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Loan Tenure (Months)</label>
              <div className="flex border-2 border-blue-500 rounded">
                <input
                  type="number"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(e.target.value)}
                  className="w-full p-2 outline-none"
                  placeholder="e.g. 60"
                />
                <span className=" px-3 py-2  bg-blue-500  text-white">M</span>
              </div>
            </div>
            <div>
              <button
                onClick={calculateEMI}
                className=" px-3 py-2 bg-blue-500   hover:bg-blue-800 text-white lg:px-4 w-full rounded"
              >
                CALCULATE
              </button>
            </div>
          </div>
          {emiResult && (
            <div className="mt-4 text-lg text-blue-700 font-medium">{emiResult}</div>
          )}
        </div>

        <Slider/>
       
        <Usefulllinks />
      </div>
    </div>
  );
};

export default Details;
