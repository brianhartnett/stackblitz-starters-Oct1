import React from 'react';
import Image from 'next/image';

export default function DesignPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">RF Design Excellence</h1>
      
      <h2 className="text-2xl font-bold text-primary mb-8">Design Process</h2>
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {/* Requirements Analysis */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="flex justify-center mb-4 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Requirements Analysis</h3>
          <p className="text-sm text-gray-600">Detailed analysis of customer specifications and performance requirements</p>
        </div>

        {/* Simulation & Modeling */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="flex justify-center mb-4 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Simulation & Modeling</h3>
          <p className="text-sm text-gray-600">Advanced electromagnetic simulation using industry-leading software</p>
        </div>

        {/* Prototype & Testing */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="flex justify-center mb-4 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Prototype & Testing</h3>
          <p className="text-sm text-gray-600">Rapid prototyping and comprehensive testing of designs</p>
        </div>

        {/* Optimization */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="flex justify-center mb-4 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">Optimization</h3>
          <p className="text-sm text-gray-600">Fine-tuning designs based on test results and performance metrics</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-primary mb-8">Design Capabilities</h2>
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[300px]">
            <Image
              src="/inspectA.jpg"
              alt="RF Design Inspection"
              fill
              style={{ objectFit: 'cover' }}
              className="rounded-lg"
            />
          </div>
          <div>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Advanced electromagnetic simulation and optimization
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Custom circulator designs from 100MHz to 18GHz
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Thermal and mechanical stress analysis
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                High-power handling optimization
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Miniaturization and surface mount designs
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Automated RF testing and verification
              </li>
            </ul>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-primary mb-8">Design Tools</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {/* EM Simulation */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full h-[200px]">
            <Image
              src="/sim.jpg"
              alt="EM Simulation"
              fill
              style={{ objectFit: 'contain' }}
              className="p-4"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold mb-2">EM Simulation</h3>
            <p className="text-sm text-gray-600">High frequency electromagnetic field simulation for accurate RF component modeling and optimization</p>
          </div>
        </div>

        {/* 3D CAD Design */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full h-[200px]">
            <Image
              src="/mech.jpg"
              alt="3D CAD Design"
              fill
              style={{ objectFit: 'contain' }}
              className="p-4"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold mb-2">3D CAD Design</h3>
            <p className="text-sm text-gray-600">Precise mechanical design and assembly modeling using advanced CAD software</p>
          </div>
        </div>

        {/* Thermal Analysis */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full h-[200px]">
            <Image
              src="/inspectA.jpg"
              alt="Thermal Analysis"
              fill
              style={{ objectFit: 'cover' }}
              className="rounded-lg"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold mb-2">Thermal Analysis</h3>
            <p className="text-sm text-gray-600">Comprehensive thermal simulation for high-power RF components</p>
          </div>
        </div>

        {/* Test & Measurement */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full h-[200px]">
            <Image
              src="/inspection.jpg"
              alt="Test & Measurement"
              fill
              style={{ objectFit: 'cover' }}
              className="rounded-lg"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold mb-2">Test & Measurement</h3>
            <p className="text-sm text-gray-600">State-of-the-art RF testing and measurement equipment for design verification</p>
          </div>
        </div>
      </div>
    </div>
  );
}