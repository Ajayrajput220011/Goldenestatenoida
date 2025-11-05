import React, { useState } from 'react';
import { AiOutlineDoubleRight } from "react-icons/ai";
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import dataone from '../Pages/dataone.jsx';

// Convert area to square feet
const getAreaInSqFt = (areaString) => {
  if (!areaString) return 0;
  const value = parseFloat(areaString.replace(/,/g, '').match(/[\d.]+/));
  const unit = areaString.toLowerCase();

  if (unit.includes("acre")) return value * 43560;
  if (unit.includes("sq.mt")) return value * 10.7639;
  if (unit.includes("sq.yd")) return value * 9;
  if (unit.includes("sq.ft")) return value;
  return value;
};

const Blogslider = () => {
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
  const [searchText] = useState('');
  const [propertyStatus] = useState('');
  const [minArea] = useState('');
  const [maxArea] = useState('');
  const [selectedAreaType] = useState('');
  const [propertyType] = useState('');
  const [propertySubType] = useState('');
  const [excludeSold] = useState('No');
  const [location] = useState('');

  const areaToSqFt = (area, type) => {
    const value = parseFloat(area);
    if (isNaN(value)) return 0;
    switch (type.toLowerCase()) {
      case 'acre': return value * 43560;
      case 'sq.mt': return value * 10.7639;
      case 'sq.yd': return value * 9;
      case 'sq.ft': return value;
      default: return value;
    }
  };

  const filteredProperties = dataone.filter((prop) => {
    const areaInSqFt = getAreaInSqFt(prop.area);

    const matchesSearch =
      prop.id.toLowerCase().includes(searchText.toLowerCase()) ||
      prop.location.toLowerCase().includes(searchText.toLowerCase());

    const matchesLocation =
      location === '' || prop.location.toLowerCase().includes(location.toLowerCase());

    const matchesStatus =
      propertyStatus === '' || prop.status.toLowerCase() === propertyStatus.toLowerCase();

    const matchesPropertyType =
      propertyType === '' || prop.Types.toLowerCase() === propertyType.toLowerCase();

    const matchesSubType =
      propertySubType === '' || prop.Factory.toLowerCase() === propertySubType.toLowerCase();

    const min = minArea ? areaToSqFt(minArea, selectedAreaType) : 0;
    const max = maxArea ? areaToSqFt(maxArea, selectedAreaType) : Infinity;
    const matchesArea = areaInSqFt >= min && areaInSqFt <= max;

    const notSoldOut = excludeSold === 'No' || prop.sold.toLowerCase() !== 'yes';

    return (
      matchesSearch &&
      matchesLocation &&
      matchesStatus &&
      matchesPropertyType &&
      matchesSubType &&
      matchesArea &&
      notSoldOut
    );
  });

  return (
    <div className="w-full px-3 lg:px-4 py-6"> 
      <h2 className="text-blue-700 text-2xl md:text-4xl lg:text-2xl font-bold text-center border-b-2 md:border-b-4  lg:border-b-2 pb-2 mb-6">
        Featured Posts
      </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
        {filteredProperties.slice(0, 9).map((prop, index) => (
          <div
            key={index}
                        className="bg-black text-white rounded-2xl overflow-hidden shadow transition-all duration-300 transform hover:bg-blue-700 hover:shadow-xl hover:-translate-y-3 "
          >
            <Link to={`/Detailsone/${prop.id}`} 
onClick={() => handleNavigate(`/Detailsone/${prop.id}`)}>
              <img
                src={prop.image1}
                alt={prop.name}
                className="w-full h-60 md:h-90 lg:h-52 transform transition-transform duration-300 ease-in-out hover:scale-110  "
                onError={(e) => (e.target.src = '/default.jpg')}
              />
            </Link>

            <div className="p-4 space-y-2">
              <h3 className=" text-sm leading-loose  md:text-3xl lg:text-[1rem] font-semibold text-justify">
                Residential {prop.title}
              </h3>

              <div className="flex items-center justify-between text-md md:text-4xl lg:text-sm ">
                  <img src="/gold4.jpg" alt="" className="w-35 h-12 md:w-90 md:h-30  lg:w-35 lg:h-12" />
                  <span>{prop.data}</span>
                </div>

<div className="flex justify-center items-center mt-2  text-[1rem]  md:text-4xl lg:text-[1rem] font-bold gap-2">
  <Link to="" className="flex items-center gap-2">
    Read more <AiOutlineDoubleRight />
  </Link>
</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogslider;
