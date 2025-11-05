import React from "react";
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const CAbout = () => {
   const navigate = useNavigate();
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
  return (
    <>
    <div className="py-5 px-3 lg:px-4  bg-white">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-8 md:gap-12">
        
        {/* Image Left on Desktop */}
        <div className="w-full lg:w-1/2 overflow-hidden rounded-lg">
          <img
            src="/ar96.jpg"
            alt="Real Estate Consultation"
            className="w-full h-auto rounded-md shadow-md  bg-linear-to-r from-cyan-500 to-blue-500 transform transition-transform duration-300 ease-in-out hover:scale-110 "
          />
        </div>

        {/* Text Right on Desktop */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="flex items-center">
            <div className="w-10 h-1 bg-blue-700"></div>
            <h2 className="text-blue-700 ml-3 text-2xl md:text-5xl lg:text-3xl font-semibold">
            Our Workplace Culture
            </h2>
          </div>

          <h3 className="text-2xl md:text-4xl lg:text-3xl font-bold text-gray-900">
            Employee Benefits
          </h3>

          <p className="text-gray-700 text-justify leading-relaxed text-md  md:text-3xl lg:text-lg">
           At GOLDEN ESTATE, you have the freedom to shape your career on your own terms. Here, you'll experience a flexible work environment that is inclusive and collaborative, where your team stands by you at every step. Each day, you're encouraged to grow, learn, and bring out the best in yourself.
          </p>

          <strong className="block text-black text-md text-justify md:text-3xl lg:text-lg">
            "Every day brings you the opportunity to grow and the inspiration to become better."
          </strong>

          <Link
            to="/career"
            
onClick={() => handleNavigate("/career")}
             className=" text-lg lg:text-lg inline-block bg-blue-800 text-white px-6 py-3 rounded shadow hover:bg-blue-900 transition duration-200"
          >
            Discover Employee Benefits
          </Link>
        </div>
      </div>
    </div>
    </>
  );
};

export default CAbout;
