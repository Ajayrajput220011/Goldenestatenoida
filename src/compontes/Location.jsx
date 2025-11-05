import React, { useState } from 'react';
import {
  MdLocalHospital,
  MdDirectionsBus,
  MdOutlineSchool,
  MdPark,
  MdShoppingCart,
} from 'react-icons/md';
import { FaUniversity } from 'react-icons/fa';

const Location = () => {
  const [active, setActive] = useState('park');
  const [radius, setRadius] = useState('2');

  const tabs = [
    { value: 'park', label: 'Parks', icon: <MdPark  /> },
    { value: 'school', label: 'Schools', icon: <MdOutlineSchool  /> },
    { value: 'atm', label: 'ATMs', icon: <FaUniversity  /> },
    { value: 'bus', label: 'Transport', icon: <MdDirectionsBus  /> },
    { value: 'market', label: 'Marketplaces', icon: <MdShoppingCart  /> },
    { value: 'hospital', label: 'Hospitals', icon: <MdLocalHospital  /> },
  ];

  // Dynamically generate Google Map iframe src
  const getIframeSrc = (type) => {
    const query = `${type} near Noida within ${radius} km`;
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  };

  return (
    <div className="bg-white  p-4 w-full">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Nearby Facilities</h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActive(tab.value)}
            className={`flex items-center gap-2 px-4 py-2 rounded transition text-sm md:text-3xl lg:text-base ${
              active === tab.value
                ? 'bg-blue-800 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-blue-100'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Radius Dropdown */}
      <div className="mb-4">
        <label className="mr-2 text-gray-700 font-medium">Radius:</label>
        <select
          className="p-2 border rounded"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6].map((r) => (
            <option key={r} value={r}>
              {r} KM
            </option>
          ))}
        </select>
      </div>

      {/* Map */}
      <div className="w-full h-[300px] md:h-[400px] overflow-hidden ">
        <iframe
          title={`Nearby ${active}`}
          src={getIframeSrc(active)}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Location;
