import React from 'react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">Contact Us</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-2xl font-bold mb-8">Get in Touch</h2>
        
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="text-primary mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <a href="mailto:brian.hartnett@slmcirculators.com" className="text-gray-700 hover:text-primary block">
                brian.hartnett@slmcirculators.com
              </a>
              <a href="mailto:brian.murray@slmcirculators.com" className="text-gray-700 hover:text-primary block mt-1">
                brian.murray@slmcirculators.com
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="text-primary mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <a href="tel:+353872254092" className="text-gray-700 hover:text-primary">
                +353 87 2254092
              </a>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-4xl font-bold text-primary mb-8">Our Locations</h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Headquarters */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full" style={{ paddingTop: '66.67%' }}>
            <Image
              src="/office2.jpg"
              alt="SLM Circulators Headquarters"
              fill
              style={{ objectFit: 'cover' }}
              className="absolute inset-0"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Headquarters</h3>
            <p className="text-gray-600 mb-1">The Cube Building</p>
            <p className="text-gray-600">Cork, Ireland</p>
          </div>
        </div>

        {/* Manufacturing Partner - Daiwa */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full" style={{ paddingTop: '66.67%' }}>
            <Image
              src="/factoryA.jpg"
              alt="Manufacturing Partner - Daiwa"
              fill
              style={{ objectFit: 'cover' }}
              className="absolute inset-0"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Manufacturing Partner - Daiwa</h3>
            <p className="text-gray-600">Shenzhen, China</p>
          </div>
        </div>

        {/* Manufacturing Partner - Y2K */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full" style={{ paddingTop: '66.67%' }}>
            <Image
              src="/y2k.jpg"
              alt="Manufacturing Partner - Y2K"
              fill
              style={{ objectFit: 'cover' }}
              className="absolute inset-0"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Manufacturing Partner - Y2K</h3>
            <p className="text-gray-600">Ho Chi Minh City, Vietnam</p>
          </div>
        </div>
      </div>
    </div>
  );
}