import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const About6 = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState("About1");

  const renderComponent = () => {
    switch (active) {
      case "About1":
        return <About1 handleNavigate={handleNavigate} />;
      case "About2":
        return <About2 handleNavigate={handleNavigate} />;
      case "About3":
        return <About3 handleNavigate={handleNavigate} />;
      case "About4":
        return <About4 handleNavigate={handleNavigate} />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="lg:px-4 w-full py-8 max-w-9xl mx-auto">
      <h2 className="text-center text-xl md:text-5xl lg:text-xl font-serif text-gray-500 mb-1 md:mb-5 lg:mb-1">
        Meet us
      </h2>
      <h1 className="text-center text-2xl md:text-5xl lg:text-2xl font-mono mb-6">
        Visit Our Office
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {["Noida", "Greater Noida", "Delhi", "Gurugram"].map((city, index) => {
          const tab = `About${index + 1}`;
          return (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-1 lg:px-4 py-2 text-[1.1rem] md:text-4xl lg:text-[1.1rem] font-semibold border-b-4 transition-all duration-200 ${
                active === tab
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-gray-700 hover:text-blue-600"
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>

      {/* Selected Location Content */}
      <div className="p-2 lg:p-4">{renderComponent()}</div>
    </div>
  );
};

// ==== Location Components ====

const About1 = ({ handleNavigate }) => (
  <OfficeSection
    title="GOLDEN ESTATE Limited - Corporate Office"
    address="322, 3rd Floor, Ocean Plaza, Sector-18, Noida-201301 (U.P)"
    mapQuery="322, 3rd Floor, Ocean Plaza, Sector-18, Noida-201301 (U.P)"
    handleNavigate={handleNavigate}
  />
);

const About2 = ({ handleNavigate }) => (
  <OfficeSection
    title="Ajay Realty Limited - Greater Noida Branch"
    address="S.L. Tower, 1st & 3rd Floor, Alfa Commercial Belt, Greater Noida, Uttar Pradesh 201310"
    mapQuery="S.L. Tower, Alfa Commercial Belt, Greater Noida"
    handleNavigate={handleNavigate}
  />
);

const About3 = ({ handleNavigate }) => (
  <OfficeSection
    title="Ajay Realty Limited - South Delhi Branch"
    address="A-32, First Floor, Feroz Gandhi Rd, Lajpat Nagar-II, New Delhi 110024"
    mapQuery="A-32, Lajpat Nagar, New Delhi"
    handleNavigate={handleNavigate}
  />
);

const About4 = ({ handleNavigate }) => (
  <OfficeSection
    title="Ajay Realty Limited - Gurugram Branch"
    address="JMD Regent Square GF-11, M.G. Road, Gurugram 122001"
    mapQuery="JMD Regent Square, Gurugram"
    handleNavigate={handleNavigate}
  />
);

// ==== Reusable Office Section ====

const OfficeSection = ({ title, address, mapQuery, handleNavigate }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
    <div>
      <h1 className="text-black text-xl md:text-4xl lg:text-xl font-bold font-serif mb-1">
        {title}
      </h1>
      <p className="text-sm md:text-3xl lg:text-[17px] text-gray-700">
        {address}
      </p>
      <h2 className="mt-3 font-semibold text-md md:text-3xl lg:text-[17px]">
        +91-991-1115-914 , +91-931-0005-914
      </h2>
      <h3 className="text-sm md:text-3xl lg:text-[17px] text-blue-700 mt-1 font-bold">
        Directions
      </h3>
      <ImageGrid />
      <Link
        to="/gallery"
        onClick={() => handleNavigate("/gallery")}
        className="bg-blue-700 text-white inline-block font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl mt-3 p-2"
      >
        View More Photos
      </Link>
    </div>

    <div className="w-full h-64 md:h-80 lg:h-[75vh] rounded overflow-hidden shadow-sm bg-gray-200">
      <iframe
        src={`https://maps.google.com/maps?q=${encodeURIComponent(
          mapQuery
        )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
        className="w-full h-full"
        title={`${title} Map`}
        loading="lazy"
      ></iframe>
    </div>
  </div>
);

// ==== Image Grid Component ====

const ImageGrid = () => (
  <div className="grid grid-cols-2 my-4 gap-2  ">
    
    {["/ofice1.jpg", "/ar86.jpg", "/ar85.jpg", "/ofice4.jpg"].map(
      (src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`Office view ${idx + 1}`}
          className="w-full h-32 md:h-40 lg:h-44 rounded-lg "
        />
        
      )
    )}
    
  </div>
);

export default About6;
