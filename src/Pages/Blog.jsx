import React, { useState, useEffect } from 'react';
import { AiOutlineDoubleRight } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import dataone from '../Pages/dataone.jsx';
import Buynow from './Buynow.jsx';
import CtaSection from './CtaSection.jsx';

// Area conversion
const getAreaInSqFt = (areaString) => {
  if (!areaString) return 0;
  const value = parseFloat(areaString.replace(/,/g, '').match(/[\d.]+/));
  const unit = areaString.toLowerCase();

  if (unit.includes('acre')) return value * 43560;
  if (unit.includes('sq.mt')) return value * 10.7639;
  if (unit.includes('sq.yd')) return value * 9;
  if (unit.includes('sq.ft')) return value;
  return value;
};

const Blog = () => {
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
  }, [
    searchText,
    propertyStatus,
    minArea,
    maxArea,
    selectedAreaType,
    propertyType,
    propertySubType,
    sortBy,
    location,
    excludeSold
  ]);

  const areaToSqFt = (area, type) => {
    const val = parseFloat(area);
    switch (type) {
      case 'acre':
        return val * 43560;
      case 'sqmt':
        return val * 10.7639;
      case 'sqyd':
        return val * 9;
      case 'sqft':
        return val;
      default:
        return val;
    }
  };

  const filteredProperties = dataone
    .filter((prop) => {
      const areaInSqFt = getAreaInSqFt(prop.area);
      const matchesSearch =
        prop.id.toLowerCase().includes(searchText.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchText.toLowerCase());
      const matchesLocation =
        location === '' ||
        prop.location.toLowerCase().includes(location.toLowerCase());
      const matchesStatus =
        propertyStatus === '' ||
        prop.status.toLowerCase() === propertyStatus.toLowerCase();
      const matchesPropertyType =
        propertyType === '' ||
        prop.Types.toLowerCase() === propertyType.toLowerCase();
      const matchesSubType =
        propertySubType === '' ||
        prop.Factory.toLowerCase() === propertySubType.toLowerCase();
      const min = minArea ? areaToSqFt(minArea, selectedAreaType) : 0;
      const max = maxArea ? areaToSqFt(maxArea, selectedAreaType) : Infinity;
      const matchesArea = areaInSqFt >= min && areaInSqFt <= max;
      const notSoldOut =
        excludeSold === 'No' || prop.sold.toLowerCase() !== 'yes';

      return (
        matchesSearch &&
        matchesLocation &&
        matchesStatus &&
        matchesPropertyType &&
        matchesSubType &&
        matchesArea &&
        notSoldOut
      );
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
    <>
      <Buynow />

      <div className="text-blue-700 text-2xl md:text-5xl lg:text-2xl font-bold mx-4 border-b-2 md:border-b-4 lg:border-b-2 p-2 mb-4 pb-2 md:pb-5 lg:pb-2 ">
        <h1>Latest Blog</h1>
      </div>

      <div className="container mx-auto px-3 lg:px-4 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-8">
          {paginatedProperties.map((prop, index) => (
            <div
              key={index}
              className="bg-black text-white rounded-2xl overflow-hidden shadow transition-all duration-300 transform hover:bg-blue-700 hover:shadow-xl hover:-translate-y-3 "

            >
              <Link to={`/Detailsone/${prop.id}`} className='overflow-hidden '>
              <div>
                <img
                  src={prop.image1}
                  alt={prop.name}
                  onError={(e) => (e.target.src = '/default.jpg')}
                  className="w-full h-60 md:h-90 lg:h-52 transform transition-transform duration-300 ease-in-out hover:scale-110  "
                />
                </div>
              </Link>

              <div className="p-4 space-y-2">
                <h2 className=" text-sm leading-loose  md:text-3xl lg:text-[1rem] font-semibold text-justify">Residential {prop.title}</h2>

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

        {/* Pagination */}
        <div className="flex justify-center gap-2 text-lg my-5 lg:my-5">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-30"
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
                  className={`px-3 py-1 border rounded ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-black'
                  }`}
                >
                  {page}
                </button>
              );
            } else if (
              page === currentPage - 2 ||
              page === currentPage + 2
            ) {
              return <span key={page}>...</span>;
            }
            return null;
          })}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-30"
          >
            &gt;
          </button>
        </div>
      </div>
      <CtaSection/>
    </>
  );
};

export default Blog;
