import React from 'react';
import { Award, Users, Leaf, Heart, Globe, Truck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h1>
            <p className="text-xl text-green-100 leading-relaxed">
              Bharat Ka Swad has been on a mission to bring the purest, 
              most authentic spices from Indian farms directly to your kitchen. 
              Our journey began with a simple belief: food tastes better when it's made with love and the finest ingredients.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To preserve the authentic taste of traditional Indian cuisine by providing the highest quality, 
                naturally pure spices and masala powders. We believe that great cooking starts with great ingredients, 
                and we are committed to sourcing only the finest spices from trusted farmers across India.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our vision is to become the most trusted name in authentic Indian spices worldwide, 
                while supporting sustainable farming practices and empowering local communities.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Spice farm"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600"></p>
                  <p className="text-sm text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything we do is guided by our core values, which have remained unchanged since our founding.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Purity',
                description: 'We never compromise on the purity of our spices. No artificial colors, preservatives, or additives ever make it into our products.'
              },
              {
                icon: Heart,
                title: 'Authenticity',
                description: 'Each spice blend follows traditional recipes passed down through generations, ensuring authentic flavors in every grain.'
              },
              {
                icon: Award,
                title: 'Quality',
                description: 'Rigorous quality control at every step ensures that only the finest spices reach your kitchen.'
              },
              {
                icon: Users,
                title: 'Community',
                description: 'We support local farmers and their communities, ensuring fair trade and sustainable farming practices.'
              },
              {
                icon: Globe,
                title: 'Sustainability',
                description: 'Environmental responsibility guides our sourcing and packaging decisions, protecting the planet for future generations.'
              },
              {
                icon: Truck,
                title: 'Reliability',
                description: 'Consistent quality, timely delivery, and exceptional customer service you can count on, every time.'
              }
            ].map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                  <value.icon className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">From Farm to Your Table</h2>
            <p className="text-xl text-gray-600">Our meticulous process ensures the highest quality at every step</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Sourcing',
                description: 'We partner with trusted farmers across India, selecting only the finest quality raw spices.'
              },
              {
                step: '02',
                title: 'Processing',
                description: 'Traditional methods combined with modern hygiene standards ensure optimal flavor and purity.'
              },
              {
                step: '03',
                title: 'Quality Control',
                description: 'Every batch undergoes rigorous testing for quality, purity, and authenticity before packaging.'
              },
              {
                step: '04',
                title: 'Delivery',
                description: 'Carefully packaged and delivered fresh to maintain the integrity of flavors and aromas.'
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50,000+', label: 'Happy Customers' },
              { number: '100+', label: 'Partner Farms' },
              { number: '25+', label: 'Years of Trust' },
              { number: '99.5%', label: 'Customer Satisfaction' }
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-green-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Message */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">A Message from Our Founder</h2>
          <div className="bg-gray-50 rounded-lg p-8">
            <blockquote className="text-lg text-gray-700 leading-relaxed mb-6 italic">
              "When I started Shuddh Swad in 1995, my dream was simple: to share the incredible flavors of authentic Indian spices with families everywhere. Today, as we serve thousands of customers across the globe, that dream remains our driving force. Every spice we sell carries with it the love, tradition, and care that makes Indian cuisine so special."
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p className="font-semibold text-gray-900">Rajesh Patel</p>
                <p className="text-gray-600">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;