import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Input from '../components/primary/Input';
import TextArea from '../components/primary/TextArea';
import Button from '../components/primary/Button';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 765-4321'],
      link: 'tel:+15551234567',
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      details: ['info@serenityspa.com', 'support@serenityspa.com'],
      link: 'mailto:info@serenityspa.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      details: ['123 Spa Street', 'Wellness City, WC 12345'],
      link: 'https://maps.google.com',
    },
    {
      icon: <FaClock />,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 8:00 PM', 'Sat - Sun: 10:00 AM - 6:00 PM'],
      link: null,
    },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, name: 'Facebook', link: '#', color: 'hover:bg-blue-600' },
    { icon: <FaInstagram />, name: 'Instagram', link: '#', color: 'hover:bg-pink-600' },
    { icon: <FaTwitter />, name: 'Twitter', link: '#', color: 'hover:bg-blue-400' },
    { icon: <FaLinkedin />, name: 'LinkedIn', link: '#', color: 'hover:bg-blue-700' },
    { icon: <FaWhatsapp />, name: 'WhatsApp', link: '#', color: 'hover:bg-green-600' },
  ];

  const faqs = [
    {
      question: 'Do I need an appointment?',
      answer: 'Yes, we recommend booking in advance to ensure availability. Walk-ins are welcome based on availability.',
    },
    {
      question: 'What are your cancellation policies?',
      answer: 'Please provide at least 24 hours notice for cancellations to avoid cancellation fees.',
    },
    {
      question: 'Do you offer gift cards?',
      answer: 'Yes! Gift cards are available in any amount and can be purchased online or in-store.',
    },
    {
      question: 'Are your products available for purchase?',
      answer: 'Absolutely! All our professional products are available for purchase in our shop or online.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team today!"
        backgroundImage="https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center card-hover fade-in"
              >
                <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
                  <div className="text-4xl text-amber-600">{info.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600 mb-1">
                    {info.link && idx === 0 ? (
                      <a
                        href={info.link}
                        className="hover:text-amber-600 transition-colors"
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {detail}
                      </a>
                    ) : (
                      detail
                    )}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="fade-in">
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Send Us a Message</h2>
                <p className="text-gray-600 text-lg">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              {submitted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
                  <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h3>
                  <p className="text-gray-600">
                    Your message has been sent successfully. We'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <Input
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      required
                    />
                    <Input
                      label="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <Input
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      required
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-600 focus:outline-none transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="booking">Booking Inquiry</option>
                      <option value="products">Product Information</option>
                      <option value="services">Service Questions</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="mb-8">
                    <TextArea
                      label="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" icon={<FaPaperPlane />}>
                    Send Message
                  </Button>

                  <p className="text-center text-gray-500 text-sm mt-4">
                    We typically respond within 24 hours
                  </p>
                </form>
              )}
            </div>

            {/* Map & Additional Info */}
            <div className="fade-in">
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Visit Our Spa</h2>
                <p className="text-gray-600 text-lg">
                  Come experience our luxurious facilities in person. We're conveniently located in the heart of the city.
                </p>
              </div>

              {/* Map */}
              <div className="bg-gray-200 rounded-xl overflow-hidden shadow-xl mb-8 h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98823492346679!3d40.75889497138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1699564789123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Serenity Spa Location"
                ></iframe>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Connect With Us
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  Follow us on social media for updates, tips, and special offers
                </p>
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      className={`bg-white p-4 rounded-full text-gray-700 ${social.color} hover:text-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-1`}
                      aria-label={social.name}
                    >
                      <div className="text-2xl">{social.icon}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Quick answers to common questions
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg card-hover fade-in"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-start">
                  <span className="text-amber-600 mr-3 flex-shrink-0">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-gray-600 ml-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Our customer support team is available during business hours to help you with any urgent matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+15551234567">
                <Button size="lg" variant="outline" icon={<FaPhone />}>
                  Call Us Now
                </Button>
              </a>
              <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" icon={<FaWhatsapp />}>
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-12 text-center shadow-xl fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Get exclusive offers, wellness tips, and updates delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-amber-600 focus:outline-none"
              />
              <Button size="lg" icon={<FaPaperPlane />}>
                Subscribe
              </Button>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;