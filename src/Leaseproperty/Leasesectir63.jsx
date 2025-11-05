import React, { useState, useEffect } from 'react';
import Reachout from "../compontes/Reachout.jsx";
import Faq from '../compontes/Faq.jsx';
import Usefulllinks from '../compontes/Usefulllinks.jsx';
import { Link } from 'react-router-dom';
import data from '../compontes/data.jsx';
import Information from '../compontes/Information.jsx';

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

const Leasesectir63 = () => {
  const [activeTab, setActiveTab] = useState('BUY');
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

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    setCurrentPage(1);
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

  const filteredProperties = data
      .slice(61,70).filter((prop) =>  {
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

  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

  return (
    <div className="overflow-hidden  min-h-screen  mt-22 md:mt-36 lg:mt-21 xl:mt-22 bg-blue-800 text-white">
      <div className='text-center py-2 md:py-4 lg:py-2 '>
        <h2 className='text-3xl md:text-5xl lg:text-3xl font-bold font-serif'>Premium Solution</h2>
        <h1 className='text-5xl md:text-6xl lg:text-5xl py-2 font-bold font-serif'>Find & Select Property</h1>
        <div className='space-x-5 mb-5 lg:mb-2 text-md  md:text-4xl lg:text-xl font-bold font-serif pt-5'>
          <Link to="/search">BUY</Link>
          <Link to="/lease2">LEASE</Link>
          <Link to="/ptr">PRE LEASED</Link>
        </div>
      </div>

      {/* Filters */}
    <div className="lg:p-4  overflow-hidden mx-4 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-5 items-center gap-4 text-md  md:text-3xl lg:text-[0.9rem] ">

        <select
          className="bg-white  w-full   xl:w-60 text-black px-4 py-2 rounded focus:outline-none"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
         <option vlaue="Location">Select Loaction</option>
          <option>Noida</option>
          <option>Delhi</option>
          <option>Gurgaon</option>
          <option>Greater Noida</option>
        </select>

        <select
          className="bg-white w-full  xl:w-60 text-black px-4 py-2 rounded focus:outline-none"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        >
          <option vlaue="Property Types">Property Types</option>
          <option>Commercial</option>
          <option>Industrial</option>
          <option>Institutional</option>
          <option>Residential</option>
        </select>

        <select
          className="bg-white w-full  xl:w-60 text-black px-4 py-2 rounded focus:outline-none"
          value={propertySubType}
          onChange={(e) => setPropertySubType(e.target.value)}
        >
          <option value="">Property Sub Type</option>
          <option>Plot</option>
          <option>Shed</option>
          <option>Factory</option>
          <option>Warehouse/Godown</option>
        </select>

        <input
          type="text"
          placeholder="Search by locality or property ID"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="px-4 bg-white py-2 rounded w-full  xl:w-60 text-black focus:outline-none"
        />

        <button className="bg-blue-600 text-white px-6 py-2 rounded font-semibold mb-4 lg:mb-0 ">SEARCH PROPERTY</button>
      </div>
      
      <div className="px-5 py-2 max-w-1xl mx-auto bg-white text-black">
        <div className="flex flex-wrap items-center text-[17px] md:text-3xl  lg:text-[17px]">
          <Link to="/" className="inline-block text-blue-700 px-2 underline">Home</Link>
          <span>/ lease Industrial Property Noida Industrial Property For Rent In Sector 1  {location || "..."}</span>
        </div>
        <h1 className=" text-md md:text-[2.5rem]  lg:text-2xl xl:text-3xl font-semibold mt-1">
          Industrial Property For Rent In Sector 1  {location || "Your Location"}
        </h1>
      </div>
    
           

      {/* Advanced Filters */}
      
      <div className=' h-auto lg: xl:h-40 bg-black'>
      <div className="bg-white text-black  p-4 flex flex-wrap gap-1 xl:gap-6 items-end justify-between text-md md:text-3xl lg:text-lg xl:text-xl">
        <div className=' w-full lg:w-auto'>
          <label className="block font-bold  font-serif py-1">Property Status</label>
          <select className="border-3 border-blue-500    w-full lg:w-35 xl:w-auto  rounded px-3 py-1 focus:outline-none" value={propertyStatus} onChange={(e) => setPropertyStatus(e.target.value)}>
            <option value="">Status</option>
            <option>Warm-shell</option>
            <option>Semi Furnished</option>
            <option>Furnished</option>
            <option>Under Construction</option>
            <option>New</option>
            <option>Old</option>
            <option>Bare-shell</option>
          </select>
        </div>

        <div>
          <label className="block font-bold  font-serif py-1">Area</label>
          <div className="flex gap-2 w-full lg:w-auto">
            <input type="number" placeholder="min" value={minArea} onChange={(e) => setMinArea(e.target.value)} className="border-3 border-blue-500 rounded px-3 py-1 focus:outline-none  w-full lg:w-24" />
            <input type="number" placeholder="max" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} className="border-3 border-blue-500 rounded px-3 py-1 focus:outline-none  w-full lg:w-24" />
            <select className="border-3 border-blue-500 rounded px-3 py-1 focus:outline-none" value={selectedAreaType} onChange={(e) => setSelectedAreaType(e.target.value)}>
              <option value="">Area Type</option>
              <option value="acre">Acres</option>
              <option value="sqft">SqFt</option>
              <option value="sqmt">SqMt</option>
              <option value="sqyd">SqYd</option>
            </select>
          </div>
        </div>

        <div className=' w-full lg:w-auto'>
          <label className="block font-bold  font-serif py-1">Sort by</label>
          <select className="border-3  w-full    xl:w-auto  border-blue-500 rounded px-3 py-1 focus:outline-none" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Sort By</option>
            <option value="latest">Sort By Latest</option>
            <option value="low">Sort By Low Price</option>
            <option value="high">Sort By High Price</option>
            <option value="possession">Sort By Possession Date</option>
          </select>
        </div>

        <div className=' w-full lg:w-auto'>
          <label className="block font-bold  py-1 font-serif">Exclude Sold Out</label>
          <select className="border-3     w-full  xl:w-auto border-blue-500 rounded px-3 py-1 focus:outline-none" value={excludeSold} onChange={(e) => setExcludeSold(e.target.value)}>
            <option>No</option>
            <option>Yes</option>
          </select>
        </div>
      </div>
      </div>

      {/* Cards */}
      <div className="flex flex-col  px-3 lg:px-0 xl:flex-row  bg-blue-500  py-5  space-y-5 xl:space-y-0">
        <div>

        
        <div className="w-full xl:w-[70vw] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4  text-md md:text-2xl lg:text-[1.1rem]  lg:px-4 " >
          {paginatedProperties.map((prop, index) => (
            <div key={index} className="rounded-lg shadow bg-white text-black  overflow-hidden h-auto">
              <Link to={`/details/${prop.id}`} >
                 
                <div className='overflow-hidden'>
               <img
            src={prop.image1}
            alt={prop.name}
            className="w-full h-48 md:h-80 lg:h-48 transform transition-transform duration-300 ease-in-out hover:scale-110 "
            onError={(e) => (e.target.src = '/default.jpg')}
          />
          </div>
          </Link>
              
              <div className="p-2">
                <h2 className="font-semibold text-md md:text-4xl md:mb-5 lg:mb-0 lg:text-lg xl:text-[1.1rem] ">Residential {prop.title}</h2>
                <p className=" text-gray-700 flex justify-between text-sm md:text-3xl lg:text-sm md:mb-3 lg:mb-3"><strong>Property ID:</strong> {prop.id}</p>
                <p className=" text-gray-700  flex justify-between text-left text-sm md:text-3xl lg:text-sm md:mb-3 lg:mb-3"><strong>Area:</strong> {prop.area}</p>
                <p className=" text-gray-700 pt-2 flex justify-between text-left text-sm md:text-3xl lg:text-sm md:mb-3 lg:mb-3"><strong>Location:</strong>{prop.location}</p>

                <Link to="/enquiry" className="inline-block text-center bg-blue-600 text-white px-4 py-2 md:py-5 lg:py-2 mt-3 rounded w-full text-lg md:text-4xl lg:text-lg">
                  Enquiry Now
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center my-5  gap-1 text-2xl md:text-4xl lg:text-2xl text-white">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1  mb-5"
        >
          &lt;
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          if (
            page === 1 ||
            page === totalPages ||
            (page >= currentPage - 1 && page <= currentPage + 1)
          ) {
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 mb-5  ${currentPage === page ? 'bg-white text-blue-800' : 'text-white'}`}
              >
                {page}
              </button>
            );
          } else if (
            (page === currentPage - 2 && page > 2) ||
            (page === currentPage + 2 && page < totalPages - 1)
          ) {
            return <span key={page} className="px-2">...</span>;
          }
          return null;
        })}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 mb-5 "
        >
          &gt;
        </button>
      </div>
        </div>
        <div className=' w-full mt-[-90px]  ml-0 xl:ml-9 lg:mt-[-105px]'>
        <Reachout />
        </div>
        </div>
      

      {/* Pagination */}

      <Faq />
      <Information />
      <Usefulllinks />
    </div>
  );
};

export default Leasesectir63;
