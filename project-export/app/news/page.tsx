import React from 'react';
import Image from 'next/image';

export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">News & Updates</h1>
      
      <div className="space-y-8">
        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00497</h2>
          <p className="text-gray-600 mb-4">September 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/10mm circulator.jpg"
                alt="BRFE00497 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00497, a 945MHz to 960MHz circulator in a 10mm SMT package. With an Insertion Loss of less than 0.40dB, Return Loss greater than 20dB, and Isolation greater than 20dB, this circulator offers superior RF performance for wireless infrastructure applications.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00431, 2110MHz – 2170MHz SMT Circulator</h2>
          <p className="text-gray-600 mb-4">April 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/15mm_circulator.jpg"
                alt="BRFE00431 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00431, a high-performance 15mm SMT circulator designed for wireless infrastructure applications. Operating at 2110MHz – 2170MHz, this circulator features exceptional RF performance with Insertion Loss less than 0.25dB, Return Loss and Isolation greater than 20dB, IMD greater than 60dBc, and Power Handling of 70W. Operating over a wide temperature range of -40°C to 110°C.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00352, 3.3GHz to 3.8GHz 7mm SMT Circulator</h2>
          <p className="text-gray-600 mb-4">March 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/7mm2.jpg"
                alt="BRFE00352 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00352, a 3300MHz to 3800MHz circulator in a 7mm SMT package. With an exceptionally low Insertion Loss of less than 0.40dB, Return Loss greater than 19dB, and Isolation greater than 19dB, this circulator offers superior RF performance. Operating over a wide temperature range of -40°C to 110°C, the BRFE00352 is ideal for demanding wireless infrastructure applications.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00368, High Power Circulator for Avionics Applications</h2>
          <p className="text-gray-600 mb-4">March 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/32mm circulator.jpg"
                alt="BRFE00368 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00368, a high-power circulator designed for avionics applications. Operating at 1030MHz – 1090MHz in a 32mm drop-in package, this circulator features exceptional RF performance with Insertion Loss less than 0.25dB, Return Loss and Isolation greater than 23dB, and impressive Peak Power handling of 3000W.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00367, 2000W Circulator for RF Energy applications</h2>
          <p className="text-gray-600 mb-4">March 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/OD-0079.png"
                alt="BRFE00367 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00367, a 2400MHz to 2500MHz circulator with 7-16DIN connectors. With an exceptionally low Insertion Loss of less than 0.35dB, Return Loss greater than 23dB, and impressive Power Handling of 2000W CW input, this circulator is ideal for demanding RF Energy applications. Now in stock at RichardsonRFPD.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00362, 5.15GHz to 5.925GHz 10mm SMT Circulator</h2>
          <p className="text-gray-600 mb-4">March 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/10mm circulator.jpg"
                alt="BRFE00362 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00362, a 5150MHz to 5925MHz circulator in a 10mm SMT package. With an exceptionally low Insertion Loss of less than 0.30dB, Return Loss greater than 20dB, and Isolation greater than 20dB, this Band 46 circulator offers superior RF performance.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00351, 2496MHz – 2690MHz 7mm SMT Circulator</h2>
          <p className="text-gray-600 mb-4">February 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/7mm2.jpg"
                alt="BRFE00351 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00351, a 2496MHz to 2690MHz circulator in a 7mm SMT package. With an exceptionally low Insertion Loss of less than 0.38dB, Return Loss greater than 20dB, and Isolation greater than 20dB, this circulator offers superior RF performance. Operating over a wide temperature range of -40°C to 110°C, the BRFE00351 is ideal for demanding wireless infrastructure applications.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00365, 300W SMT Circulator with Very Low Insertion Loss</h2>
          <p className="text-gray-600 mb-4">January 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/BRFE00365 insertion loss.png"
                alt="BRFE00365 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00365, a 2400MHz to 2500MHz circulator in a 15mm SMT package. With an exceptionally low Insertion Loss of 0.20dB maximum, Return Loss of 23dB minimum, and Isolation of 23dB minimum, this circulator offers superior RF performance. Featuring impressive power handling capabilities with 300W input power, 300W reflected power, and total power handling of 600W, the BRFE00365 is ideal for demanding RF Energy applications.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">New Product Release: BRFE00364, 1000W Circulator for the 900MHz ISM Band</h2>
          <p className="text-gray-600 mb-4">January 2025</p>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-4">
            <div className="relative h-[300px]">
              <Image
                src="/32mm circulator.jpg"
                alt="BRFE00364 Circulator"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded-lg"
              />
            </div>
            <p className="text-gray-700">
              Introducing the BRFE00364, a 902MHz to 928MHz circulator. The circulator is in a drop-in package, with Insertion Loss of 0.15dB maximum, Return Losses of 23dB minimum and Isolation of 23dB minimum. With excellent power handling of up to 1000W CW input power, the BRFE00364 is a great choice for RF Energy applications.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">SLM Circulators Now Available from RichardsonRFPD</h2>
          <p className="text-gray-600 mb-4">December 2024</p>
          <p className="text-gray-700">
            We&apos;re excited to announce we have partnered with RichardsonRFPD and our line of high-performance RF circulators are now available on their website.
          </p>
          <a 
            href="https://shop.richardsonrfpd.com/Products/Search?searchBox=slm&instockonly=false"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-primary hover:text-blue-700"
          >
            Learn More →
          </a>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">BRFE00250: 2.45GHz 1000W circulator for RF Energy applications</h2>
          <p className="text-gray-600 mb-4">September 2024</p>
          <p className="text-gray-700">
            SLM introduces the BRFE00250, a 2.4GHz - 2.5GHz designed specifically for the RF Energy market. With an Insertion Loss of only 0.15db, this 32mm x 32mm drop-in circulator can handle up to 1000W of CW input power over an operating temperature range of 10C to 85C.
          </p>
        </article>
      </div>
    </div>
  );
}