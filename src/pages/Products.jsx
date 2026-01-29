import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Button from '../components/primary/Button';
import { 
  FaSpa, 
  FaLeaf, 
  FaHeart,
  FaStar,
  FaShoppingCart,
  FaSearch,
  FaFilter,
  FaCheck
} from 'react-icons/fa';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products', icon: <FaSpa /> },
    { id: 'skincare', name: 'Skincare', icon: <FaLeaf /> },
    { id: 'haircare', name: 'Hair Care', icon: <FaSpa /> },
    { id: 'bodycare', name: 'Body Care', icon: <FaHeart /> },
    { id: 'aromatherapy', name: 'Aromatherapy', icon: <FaLeaf /> },
  ];

  const products = [
    // Skincare Products
    {
      id: 1,
      category: 'skincare',
      name: 'Radiance Facial Serum',
      description: 'Vitamin C enriched serum for bright, glowing skin',
      price: 89.99,
      originalPrice: 120.00,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 124,
      badge: 'Bestseller',
      organic: true,
    },
    {
      id: 2,
      category: 'skincare',
      name: 'Hydrating Face Cream',
      description: 'Deep moisturizing cream with hyaluronic acid',
      price: 65.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1556229010-aa3e1ca13959?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 89,
      badge: null,
      organic: true,
    },
    {
      id: 3,
      category: 'skincare',
      name: 'Anti-Aging Eye Cream',
      description: 'Reduces fine lines and dark circles',
      price: 75.00,
      originalPrice: 95.00,
      image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 156,
      badge: 'New',
      organic: false,
    },
    {
      id: 4,
      category: 'skincare',
      name: 'Gentle Cleansing Foam',
      description: 'Natural cleanser for all skin types',
      price: 42.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviews: 203,
      badge: null,
      organic: true,
    },

    // Hair Care Products
    {
      id: 5,
      category: 'haircare',
      name: 'Nourishing Shampoo',
      description: 'Sulfate-free formula for healthy hair',
      price: 38.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 178,
      badge: 'Bestseller',
      organic: true,
    },
    {
      id: 6,
      category: 'haircare',
      name: 'Deep Conditioning Mask',
      description: 'Intensive repair treatment for damaged hair',
      price: 52.00,
      originalPrice: 68.00,
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 92,
      badge: null,
      organic: true,
    },
    {
      id: 7,
      category: 'haircare',
      name: 'Argan Oil Hair Serum',
      description: 'Lightweight serum for shine and smoothness',
      price: 45.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 134,
      badge: 'New',
      organic: true,
    },
    {
      id: 8,
      category: 'haircare',
      name: 'Volumizing Conditioner',
      description: 'Adds body and fullness to fine hair',
      price: 40.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviews: 87,
      badge: null,
      organic: false,
    },

    // Body Care Products
    {
      id: 9,
      category: 'bodycare',
      name: 'Luxurious Body Butter',
      description: 'Rich, creamy moisturizer for silky smooth skin',
      price: 48.00,
      originalPrice: 60.00,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 167,
      badge: 'Bestseller',
      organic: true,
    },
    {
      id: 10,
      category: 'bodycare',
      name: 'Exfoliating Body Scrub',
      description: 'Coffee & coconut oil scrub',
      price: 35.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1556229010-aa3e1ca13959?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 145,
      badge: null,
      organic: true,
    },
    {
      id: 11,
      category: 'bodycare',
      name: 'Soothing Body Lotion',
      description: 'Lightweight daily moisturizer with aloe vera',
      price: 32.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 198,
      badge: null,
      organic: true,
    },
    {
      id: 12,
      category: 'bodycare',
      name: 'Detox Bath Salts',
      description: 'Mineral-rich salts for relaxation',
      price: 28.00,
      originalPrice: 35.00,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviews: 112,
      badge: 'New',
      organic: true,
    },

    // Aromatherapy Products
    {
      id: 13,
      category: 'aromatherapy',
      name: 'Lavender Essential Oil',
      description: 'Pure therapeutic grade for relaxation',
      price: 24.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 234,
      badge: 'Bestseller',
      organic: true,
    },
    {
      id: 14,
      category: 'aromatherapy',
      name: 'Eucalyptus Diffuser Oil',
      description: 'Refreshing and invigorating blend',
      price: 22.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 156,
      badge: null,
      organic: true,
    },
    {
      id: 15,
      category: 'aromatherapy',
      name: 'Rose & Jasmine Candle',
      description: 'Natural soy candle with essential oils',
      price: 36.00,
      originalPrice: 45.00,
      image: 'https://images.unsplash.com/photo-1602874801006-96f1d6c0e021?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 189,
      badge: null,
      organic: true,
    },
    {
      id: 16,
      category: 'aromatherapy',
      name: 'Peppermint Room Spray',
      description: 'Natural air freshener and mood lifter',
      price: 18.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviews: 98,
      badge: 'New',
      organic: true,
    },
  ];

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const ProductCard = ({ product }) => {
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group relative">
        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-sm font-semibold ${
            product.badge === 'Bestseller' ? 'bg-amber-500 text-white' :
            product.badge === 'New' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
          }`}>
            {product.badge}
          </div>
        )}

        {/* Organic Badge */}
        {product.organic && (
          <div className="absolute top-4 right-4 z-10 bg-green-600 text-white p-2 rounded-full">
            <FaLeaf className="text-sm" />
          </div>
        )}

        {/* Product Image */}
        <div className="relative h-72 overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-4">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < Math.floor(product.rating) ? '' : 'opacity-30'} />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-3xl font-bold text-amber-600">${product.price}</span>
              {product.originalPrice && (
                <span className="ml-2 text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button className="w-full" icon={<FaShoppingCart />}>
            Add to Cart
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageHeader
        title="Our Products"
        subtitle="Premium organic products for your beauty and wellness routine"
        backgroundImage="https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Search and Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-0 z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-600 focus:outline-none"
              />
            </div>

            {/* Results Count */}
            <div className="text-gray-600">
              <span className="font-semibold">{filteredProducts.length}</span> products found
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-amber-50'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="fade-in">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Products Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Why Choose Our Products?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Premium quality products crafted with care
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <FaLeaf />,
                title: '100% Organic',
                description: 'Natural ingredients, no harmful chemicals',
              },
              {
                icon: <FaCheck />,
                title: 'Cruelty-Free',
                description: 'Never tested on animals',
              },
              {
                icon: <FaStar />,
                title: 'Premium Quality',
                description: 'Carefully selected and tested',
              },
              {
                icon: <FaHeart />,
                title: 'Satisfaction Guaranteed',
                description: '30-day money-back guarantee',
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need Help Choosing?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Our experts are here to help you find the perfect products for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="secondary">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;