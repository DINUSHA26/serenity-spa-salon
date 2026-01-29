import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/primary/Button';
import { FaSpa, FaCut, FaPaintBrush, FaHandSparkles, FaStar, FaQuoteLeft, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const featuredServices = [
    {
      icon: <FaSpa />,
      title: 'Massage Therapy',
      description: 'Relax and unwind with our therapeutic massage treatments tailored to your needs.',
      price: '$80',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      popular: true,
    },
    {
      icon: <FaPaintBrush />,
      title: 'Facial Treatments',
      description: 'Rejuvenate your skin with our premium facial treatments using organic products.',
      price: '$95',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <FaCut />,
      title: 'Hair Styling',
      description: 'Transform your look with our expert hair styling and coloring services.',
      price: '$65',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Absolutely amazing experience! The staff is professional and the atmosphere is so relaxing. I feel completely rejuvenated after every visit.',
      image: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'Best spa in town! The massage therapy is incredible and the facilities are top-notch. Highly recommend to anyone looking for quality relaxation.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'I love coming here for my monthly facials. The results are amazing and the service is always exceptional. Worth every penny!',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  ];

  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '5000+', label: 'Happy Clients' },
    { number: '50+', label: 'Services' },
    { number: '15+', label: 'Expert Staff' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white fade-in">
                <h3 className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</h3>
                <p className="text-lg opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Welcome to
                <span className="block text-amber-600">Serenity Spa & Salon</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At Serenity Spa & Salon, we believe in the power of relaxation and self-care. Our expert team is dedicated to providing you with an unforgettable experience that will leave you feeling refreshed, renewed, and beautiful.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                With over 10 years of experience, we offer a wide range of services from therapeutic massages to luxurious facials, all designed to help you escape the stresses of everyday life.
              </p>
              <Link to="/services">
                <Button size="lg" icon={<FaArrowRight />}>
                  Discover Our Services
                </Button>
              </Link>
            </div>
            <div className="relative fade-in">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Spa Interior"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="bg-amber-100 p-4 rounded-full">
                    <FaSpa className="text-3xl text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">10+</p>
                    <p className="text-gray-600">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Featured Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our most popular treatments designed to provide ultimate relaxation and beauty
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {featuredServices.map((service, index) => (
              <div key={index} className="fade-in">
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          <div className="text-center fade-in">
            <Link to="/services">
              <Button size="lg" variant="primary" icon={<FaArrowRight />}>
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Why Choose Serenity Spa?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience the difference that sets us apart
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <FaStar />,
                title: 'Expert Team',
                description: 'Certified professionals with years of experience',
              },
              {
                icon: <FaHandSparkles />,
                title: 'Premium Products',
                description: 'Only the finest organic and natural products',
              },
              {
                icon: <FaSpa />,
                title: 'Relaxing Atmosphere',
                description: 'Tranquil environment for ultimate relaxation',
              },
              {
                icon: <FaPaintBrush />,
                title: 'Personalized Care',
                description: 'Customized treatments for your unique needs',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center card-hover fade-in"
              >
                <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
                  <div className="text-4xl text-amber-600">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg card-hover fade-in"
              >
                <FaQuoteLeft className="text-4xl text-amber-600 mb-4 opacity-50" />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-500" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">Verified Client</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Serenity?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book your appointment today and discover the ultimate in relaxation and beauty
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button size="lg" variant="outline">
                  Book Now
                </Button>
              </Link>
              <Button size="lg" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;