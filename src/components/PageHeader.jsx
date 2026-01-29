import React from 'react';

const PageHeader = ({ title, subtitle, backgroundImage }) => {
  return (
    <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10"></div>
        <img
          src={backgroundImage || "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 fade-in">{title}</h1>
        {subtitle && (
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto fade-in">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;