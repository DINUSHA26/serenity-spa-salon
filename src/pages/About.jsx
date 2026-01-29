import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Button from '../components/primary/Button';
import { 
  FaSpa, 
  FaHeart, 
  FaLeaf, 
  FaHandsHelping, 
  FaStar,
  FaAward,
  FaCertificate,
  FaUsers,
  FaArrowRight
} from 'react-icons/fa';

const About = () => {
  const team = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Founder & Lead Therapist',
      image: 'https://randomuser.me/api/portraits/women/65.jpg',
      bio: '15+ years experience in holistic wellness and spa therapy',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Senior Esthetician',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: 'Certified in advanced skincare and facial treatments',
    },
    {
      name: 'Michael Chen',
      role: 'Master Hair Stylist',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: 'Award-winning stylist with international training',
    },
    {
      name: 'Jessica Williams',
      role: 'Massage Therapist',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      bio: 'Specialized in deep tissue and Swedish massage',
    },
    {
      name: 'David Park',
      role: 'Wellness Coordinator',
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      bio: 'Certified wellness consultant and nutritionist',
    },
    {
      name: 'Amanda Foster',
      role: 'Nail Technician',
      image: 'https://randomuser.me/api/portraits/women/72.jpg',
      bio: 'Expert in nail art and luxury manicure services',
    },
  ];

  const values = [
    {
      icon: <FaHeart />,
      title: 'Customer Care',
      description: 'Your comfort and satisfaction are our top priorities. We treat every client like family.',
    },
    {
      icon: <FaLeaf />,
      title: 'Natural Products',
      description: 'We use only organic, eco-friendly products that are gentle on your skin and the environment.',
    },
    {
      icon: <FaStar />,
      title: 'Excellence',
      description: 'We strive for perfection in every treatment, ensuring the highest quality of service.',
    },
    {
      icon: <FaHandsHelping />,
      title: 'Community',
      description: 'We believe in giving back and supporting our local community through various initiatives.',
    },
  ];

  const achievements = [
    {
      icon: <FaAward />,
      title: 'Best Spa 2024',
      description: 'Awarded by Wellness Magazine',
    },
    {
      icon: <FaCertificate />,
      title: 'Certified Organic',
      description: 'All products 100% certified',
    },
    {
      icon: <FaUsers />,
      title: '5000+ Clients',
      description: 'Trusted by thousands',
    },
    {
      icon: <FaStar />,
      title: '4.9 Rating',
      description: 'Average customer rating',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageHeader
        title="About Us"
        subtitle="Discover our story, meet our team, and learn about our commitment to excellence"
        backgroundImage="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                Founded in 2014, Serenity Spa & Salon began with a simple vision: to create a sanctuary where people could escape the stresses of daily life and reconnect with their inner peace.
              </p>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                What started as a small spa with just three treatment rooms has grown into a full-service wellness center, thanks to the trust and loyalty of our amazing clients. We've expanded our services, but our core values remain the same.
              </p>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Today, we're proud to offer a comprehensive range of spa and salon services, all delivered by our team of certified professionals who are passionate about helping you look and feel your best.
              </p>
              <Link to="/services">
                <Button size="lg" icon={<FaArrowRight />}>
                  Explore Our Services
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 fade-in">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Spa Interior"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Massage Treatment"
                className="rounded-lg shadow-lg w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Facial Treatment"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Relaxation"
                className="rounded-lg shadow-lg w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg fade-in">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FaSpa className="text-3xl text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional spa and salon services that promote wellness, beauty, and relaxation. We are committed to using sustainable practices and natural products while delivering personalized care that exceeds our clients' expectations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg fade-in">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FaStar className="text-3xl text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading wellness destination, recognized for our innovation, expertise, and unwavering commitment to holistic health. We envision a world where self-care is accessible to all and where beauty and wellness go hand in hand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center card-hover fade-in"
              >
                <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
                  <div className="text-4xl text-amber-600">{value.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Recognition and milestones we're proud of
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center card-hover fade-in"
              >
                <div className="text-5xl text-white mb-4 flex justify-center">
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-white/90">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experienced professionals dedicated to your wellness and beauty
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover fade-in"
              >
                <div className="relative h-80">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-amber-300 font-semibold">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of satisfied clients who have made Serenity Spa their wellness destination
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button size="lg" icon={<FaArrowRight />}>
                  Book an Appointment
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="secondary">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;