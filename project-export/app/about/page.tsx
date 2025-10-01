import React from 'react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">About Us</h1>
      
      <div className="space-y-16">
        {/* Our Mission Section */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Our Mission</h2>
          <div className="bg-white rounded-lg shadow-md p-8">
            <p className="text-lg text-gray-700 mb-4">
              At SLM Circulators, our mission is to advance RF technology through innovative design and precision manufacturing. With an experienced team of people in Ireland, China and Vietnam, we are well positioned to provide RF circulators for wireless and industrial applications. We strive to deliver high-performance components that enable our customers to push the boundaries of what&apos;s possible.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Our commitment to quality, reliability, and customer satisfaction drives everything we do.
            </p>
            <p className="text-lg text-gray-700">
              If you don&apos;t find what you are looking for, please let us know. We are happy to design a circulator or isolator for your specific application.
            </p>
          </div>
        </section>

        {/* Our Founding Section */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Our Founding</h2>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg text-gray-700">
                  SLM Circulators was established in 2022 by a core team of professionals with many years experience in the design and manufacture of RF circulators. Our founding principles of innovation, precision, and reliability continue to guide us as we expand our capabilities and serve customers worldwide.
                </p>
                <p className="text-lg text-gray-700 mt-4">
                  We continue to invest in cutting-edge technology and talent, establishing ourselves as a trusted partner in the RF industry. Our commitment to excellence has earned us recognition as a preferred supplier for major defense, telecommunications, and aerospace companies.
                </p>
              </div>
              <div className="relative h-[300px] rounded-lg overflow-hidden">
                <Image
                  src="/office2.jpg"
                  alt="SLM Circulators office"
                  fill
                  style={{ objectFit: 'cover' }}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Our Team</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Brian Hartnett */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex flex-col items-center">
                <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6">
                  <Image
                    src="/bh.jpg"
                    alt="Brian Hartnett"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Brian Hartnett</h3>
                <p className="text-xl text-gray-600 mb-4">General Manager</p>
                <p className="text-center text-gray-700">
                  Brian Hartnett career spans R&D Management, Sales, Product Management and Quality. He has over 35 years in the RF industry and has worked on three continents.
                </p>
              </div>
            </div>

            {/* Brian Murray */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex flex-col items-center">
                <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6">
                  <Image
                    src="/bm.jpg"
                    alt="Brian Murray"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Brian Murray</h3>
                <p className="text-xl text-gray-600 mb-4">Chief Technology Officer</p>
                <p className="text-center text-gray-700">
                  Brian Murray brings over 30 years of experience in RF engineering and holds multiple patents in circulator design. He leads our R&D initiatives and drives technological innovation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}