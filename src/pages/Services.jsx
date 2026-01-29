import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import Input from '../components/primary/Input';
import TextArea from '../components/primary/TextArea';
import Button from '../components/primary/Button';
import {
  FaSpa,
  FaCut,
  FaPaintBrush,
  FaHandSparkles,
  FaHeart,
  FaLeaf,
  FaGem,
  FaFire,
  FaCheck,
} from 'react-icons/fa';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const categories = [
    { id: 'all', name: 'All Services', icon: <FaGem /> },
    { id: 'massage', name: 'Massage', icon: <FaSpa /> },
    { id: 'facial', name: 'Facial', icon: <FaPaintBrush /> },
    { id: 'hair', name: 'Hair', icon: <FaCut /> },
    { id: 'nails', name: 'Nails', icon: <FaHandSparkles /> },
    { id: 'body', name: 'Body', icon: <FaHeart /> },
  ];

  const services = [
    {
      category: 'massage',
      icon: <FaSpa />,
      title: 'Swedish Massage',
      description: 'Classic relaxation massage using gentle, flowing strokes to ease tension and promote overall relaxation.',
      price: '$80',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
    {
      category: 'massage',
      icon: <FaFire />,
      title: 'Hot Stone Massage',
      description: 'Therapeutic massage using heated stones to melt away tension and improve circulation.',
      price: '$110',
      duration: '75 min',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'massage',
      icon: <FaLeaf />,
      title: 'Aromatherapy Massage',
      description: 'Relaxing massage with essential oils customized to your therapeutic needs.',
      price: '$95',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1610340485168-0f29a0c79e09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'facial',
      icon: <FaPaintBrush />,
      title: 'Anti-Aging Facial',
      description: 'Advanced treatment targeting fine lines and wrinkles for youthful, radiant skin.',
      price: '$120',
      duration: '90 min',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
    {
      category: 'facial',
      icon: <FaGem />,
      title: 'Deep Cleansing Facial',
      description: 'Purifying treatment to remove impurities and refresh your complexion.',
      price: '$85',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'facial',
      icon: <FaLeaf />,
      title: 'Organic Facial',
      description: 'Natural, chemical-free facial using premium organic products.',
      price: '$95',
      duration: '75 min',
      image: 'https://images.unsplash.com/photo-1595798946653-e8f87a75cd49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'hair',
      icon: <FaCut />,
      title: 'Haircut & Styling',
      description: 'Professional cut and style tailored to your face shape and lifestyle.',
      price: '$65',
      duration: '45 min',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
    {
      category: 'hair',
      icon: <FaPaintBrush />,
      title: 'Hair Coloring',
      description: 'Full color service with premium products for vibrant, long-lasting results.',
      price: '$120',
      duration: '120 min',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'hair',
      icon: <FaLeaf />,
      title: 'Deep Conditioning Treatment',
      description: 'Intensive hair treatment to restore moisture and shine.',
      price: '$45',
      duration: '30 min',
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'nails',
      icon: <FaHandSparkles />,
      title: 'Luxury Manicure',
      description: 'Complete nail care with shaping, cuticle treatment, and polish.',
      price: '$45',
      duration: '45 min',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'nails',
      icon: <FaGem />,
      title: 'Gel Manicure',
      description: 'Long-lasting gel polish application with UV curing.',
      price: '$55',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
    {
      category: 'nails',
      icon: <FaSpa />,
      title: 'Spa Pedicure',
      description: 'Relaxing foot treatment with massage, scrub, and polish.',
      price: '$60',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'body',
      icon: <FaHeart />,
      title: 'Body Wrap',
      description: 'Detoxifying treatment to nourish skin and eliminate toxins.',
      price: '$130',
      duration: '90 min',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'body',
      icon: <FaLeaf />,
      title: 'Body Scrub',
      description: 'Exfoliating treatment to reveal smooth, glowing skin.',
      price: '$85',
      duration: '60 min',
      image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      category: 'body',
      icon: <FaSpa />,
      title: 'Full Body Polish',
      description: 'Complete body treatment with scrub, mask, and moisturizer.',
      price: '$110',
      duration: '75 min',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
  ];

  const filteredServices =
    selectedCategory === 'all'
      ? services
      : services.filter((service) => service.category === selectedCategory);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking! We will contact you shortly to confirm your appointment.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageHeader
        title="Our Services"
        subtitle="Explore our comprehensive range of spa and salon treatments"
        backgroundImage="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Category Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-amber-50 shadow'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div key={index} className="fade-in">
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Deals Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Special Packages
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Save more with our curated spa packages
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Relaxation Package',
                price: '$199',
                original: '$240',
                services: [
                  'Swedish Massage (60 min)',
                  'Deep Cleansing Facial (60 min)',
                  'Luxury Manicure',
                ],
              },
              {
                name: 'Ultimate Pampering',
                price: '$349',
                original: '$425',
                popular: true,
                services: [
                  'Hot Stone Massage (75 min)',
                  'Anti-Aging Facial (90 min)',
                  'Gel Manicure',
                  'Spa Pedicure',
                ],
              },
              {
                name: 'Beauty Boost',
                price: '$249',
                original: '$310',
                services: [
                  'Haircut & Styling',
                  'Organic Facial (75 min)',
                  'Body Scrub (60 min)',
                ],
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-xl p-8 card-hover relative ${
                  pkg.popular ? 'border-4 border-amber-500' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-500 text-white px-6 py-2 rounded-full font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-amber-600">{pkg.price}</span>
                  <span className="text-gray-500 line-through ml-2">{pkg.original}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.services.map((service, idx) => (
                    <li key={idx} className="flex items-start">
                      <FaCheck className="text-amber-600 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{service}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" size="lg">
                  Book Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20" id="booking">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Book Your Appointment
              </h2>
              <p className="text-gray-600 text-lg">
                Fill out the form below and we'll get back to you shortly
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                  required
                />
                <div className="w-full">
                  <label className="block text-gray-700 font-medium mb-2">
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-600 focus:outline-none transition-colors"
                  >
                    <option value="">Choose a service</option>
                    {services.map((service, idx) => (
                      <option key={idx} value={service.title}>
                        {service.title} - {service.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <Input
                  label="Preferred Date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-8">
                <TextArea
                  label="Additional Notes"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Any special requests or preferences..."
                  rows={5}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Submit Booking Request
              </Button>

              <p className="text-center text-gray-500 text-sm mt-4">
                We'll contact you within 24 hours to confirm your appointment
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;