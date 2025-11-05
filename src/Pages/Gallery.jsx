import React, { useState } from 'react';

const images = [
  { src: '/ar92.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
  { src: '/ar87.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
  { src: '/ar29.jpg', category: 'GOLDEN ESTATE', title: 'HO- Warriors Captain with Coach' },
  { src: '/ar66.jpg', category: 'GOLDEN ESTATE', title: 'HO- Warriors Captain with Coach' },
  { src: '/ar88.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
  { src: '/ar89.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
  { src: '/ar30.jpg', category: 'GOLDEN ESTATE', title: 'HO- Warriors Captain with Coach' },
  { src: '/ar69.jpg', category: 'GOLDEN ESTATE', title: 'HO- Warriors Captain with Coach' },
  { src: '/ar90.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
  { src: '/ar91.jpg', category: 'Diwali', title: 'Diwali Celebration With CMD' },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Diwali',  'GOLDEN ESTATE'];

  const filteredImages =
    activeCategory === 'All'
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <div className="px-3 lg:px-3 xl:px-6 mt-15 md:mt-30 lg:mt-15 py-7 max-w-1xl mx-auto">
      <h1 className="text-center text-3xl md:text-6xl  lg:text-3xlfont-bold py-5">Gallery</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-6 justify-left">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={` text-sm md:text-[1.7rem] lg:text-lg px-4 py-1  md:px-4 md:py-2 lg:px-4 lg:py-1 rounded font-medium border rounded ${
              activeCategory === cat
                ? 'bg-blue-700 text-white'
                : 'bg-black text-white hover:bg-blue-600 cursor-pointer'
            } transition duration-300 cursor-pointer`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {filteredImages.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded shadow cursor-pointer bg-white"
            onClick={() => setSelectedImage(img)}
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={img.src}
                alt={img.title}
                loading="lazy"
                onError={(e) => (e.target.src = '/img/fallback.jpg')}
                className="w-full h-60  md:h-80 lg:h-60 transform hover:scale-110 transition duration-300"
              />
            </div>
            <div className="text-center text-lg md:text-3xl lg:text-lg bg-blue-700 py-2 font-medium text-white">
              {img.title}
            </div>
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/100 flex items-center justify-center">
          <div className="relative max-w-3xl w-full mx-3 lg:mx-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 text-white text-3xl font-bold z-50"
            >
              &times;
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full max-h-[90vh]  rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
