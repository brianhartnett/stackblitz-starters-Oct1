import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold text-blue-600 mb-6 leading-tight">
                Welcome to SLM Circulators
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                SLM Circulators specializes in high-performance RF circulators and isolators in wireless infrastructure, RF energy and Avionics/Military applications. We deliver innovative solutions that meet the highest industry standards.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products/10mm-smt" className="bg-blue-100 px-4 py-2 rounded-full hover:bg-blue-200 transition-colors">
                  <span className="text-blue-600 font-semibold">Wireless Infrastructure</span>
                </Link>
                <Link href="/products/rf-energy" className="bg-blue-100 px-4 py-2 rounded-full hover:bg-blue-200 transition-colors">
                  <span className="text-blue-600 font-semibold">RF Energy</span>
                </Link>
                <Link href="/products/avionics-mil" className="bg-blue-100 px-4 py-2 rounded-full hover:bg-blue-200 transition-colors">
                  <span className="text-blue-600 font-semibold">Avionics/Military</span>
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/OD-0071.jpg"
                alt="RF Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Key Features Section */}
        {/* What's New Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-4xl font-bold text-blue-600 mb-8">What&apos;s New</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[300px] rounded-lg overflow-hidden">
              <Image
                src="/15mm_circulator.jpg"
                alt="BRFE00401 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">New Product Release: BRFE00401</h3>
              <p className="text-lg text-gray-700 mb-4">5700MHz to 6650MHz 15mm SMT Circulator for RF Energy applications</p>
              <p className="text-gray-700 mb-6">
                Introducing the BRFE00401, a 5700MHz to 6650MHz circulator in a 15mm SMT package. With an Insertion Loss of 0.45dB maximum, Return Loss and Isolation of 18dB minimum, and a maximum power handling of 200W of CW power, this circulator is specifically designed for RF Energy applications.
              </p>
              <Link href="/news" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Read More News →
              </Link>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">High Performance</h3>
            <p className="text-gray-600">Exceptional RF performance with low insertion loss and high isolation for demanding applications.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Reliable Quality</h3>
            <p className="text-gray-600">ISO 9001:2015 certified manufacturing with rigorous testing and quality assurance.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Custom Solutions</h3>
            <p className="text-gray-600">Tailored designs from 100MHz to 18GHz for your specific application requirements.</p>
          </div>
        </div>
      </div>
    </div>
  );
}