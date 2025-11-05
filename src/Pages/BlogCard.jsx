import React, { useState, useEffect } from 'react';
import { AiOutlineDoubleRight } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import dataone from '../Pages/dataone.jsx';

// Area conversion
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

const BlogCard = () => {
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
  const [searchText, setSearchText] = useState('');
  const [propertyStatus, setPropertyStatus] = useState('');
  const [minArea, setMinArea] = useState('');
  const [maxArea, setMaxArea] = useState('');
  const [selectedAreaType, setSelectedAreaType] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [propertySubType, setPropertySubType] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [excludeSold, setExcludeSold] = useState('No');
  const [location, setLocation] = useState('');

  useEffect(() => {
    // Reset logic if needed on filter changes
  }, [searchText, propertyStatus, minArea, maxArea, selectedAreaType, propertyType, propertySubType, sortBy, location, excludeSold]);

  const areaToSqFt = (area, type) => {
    const val = parseFloat(area);
    switch (type) {
      case 'acre': return val * 43560;
      case 'sqmt': return val * 10.7639;
      case 'sqyd': return val * 9;
      case 'sqft': return val;
      default: return val;
    }
  };

  const filteredProperties = dataone
    .filter((prop) => {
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

      return matchesSearch && matchesLocation && matchesStatus && matchesPropertyType && matchesSubType && matchesArea && notSoldOut;
    })
    .sort((a, b) => {
      if (sortBy === 'low') return a.id.localeCompare(b.id);
      if (sortBy === 'high') return b.id.localeCompare(a.id);
      if (sortBy === 'latest') return b.id.localeCompare(a.id);
      if (sortBy === 'possession') return a.id.localeCompare(b.id);
      return 0;
    });

  return (
    <div className='bg-blue-200  w-full rounded'>
      <div className='text-blue-700 text-2xl text-4xl lg:text-2xl font-bold mx-4 border-b-2 md:border-b-4 lg:border-b-2 p-2'>
        <h1>Recent Post</h1>
      </div>

      <div className="min-h-screen text-white">
        <div className="flex p-2 space-y-5 lg:space-y-0">
          <div>
            <div className='w-full '>
              {filteredProperties.map((prop, index) => (
                <div key={index}  className="rounded p-2  my-1  hover:shadow-2xl hover:bg-white  flex flex-col lg:flex-row text-black  h-auto ">
                <div className='overflow-hidden w-full md:w-[92.8vw] lg:w-50 rounded-lg'>
                    <img
                      src={prop.image1}
                      alt={prop.name}
                      className="w-full h-[35vh] md:h-[50vh] lg:h-[17vh] rounded-lg transform transition-transform duration-300 ease-in-out hover:scale-110 "
                      onError={(e) => (e.target.src = '/default.jpg')}
                    />
                    </div>
                  
  <Link to={`/Detailsone/${prop.id}`} onClick={() => handleNavigate(`/Detailsone/${prop.id}`)}>
                  <div className="py-2 w-full lg:px-3 ">
                    <h2 className="font-semibold text-justify  text-[0.9rem] md:text-3xl  lg:text-[1rem] mb-5 lg:mb-0 leading-snug text-black">
                      Residential {prop.title}
                    </h2>
                    <h2 className="font-semibold text-justify text-[0.9rem]  md:text-3xl lg:text-[1rem] mb-5 lg:mb-0 leading-snug text-blue-700">
                      Residential {prop.new}
                    </h2>
                  </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
