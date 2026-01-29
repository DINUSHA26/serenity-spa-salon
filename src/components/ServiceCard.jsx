import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const ServiceCard = ({ icon, title, description, price, image, popular = false }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group relative">
      {popular && (
        <div className="absolute top-4 right-4 z-10 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Popular
        </div>
      )}
      
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center mb-4">
          <div className="text-4xl text-amber-600 mr-4">{icon}</div>
          <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        </div>
        
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
        
        <div className="flex items-center justify-between mt-6">
          <div>
            <span className="text-gray-500 text-sm">Starting from</span>
            <p className="text-3xl font-bold text-amber-600">{price}</p>
          </div>
          <button className="bg-amber-600 text-white p-3 rounded-full hover:bg-amber-700 transition-colors group-hover:translate-x-2 duration-300">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;