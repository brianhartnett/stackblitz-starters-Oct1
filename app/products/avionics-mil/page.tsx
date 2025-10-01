import React from 'react';
import Image from 'next/image';

export default function AvionicsMilPage() {
  const products = [
    {
      partNumber: 'BRFE00368',
      lowFreq: 1030,
      highFreq: 1090,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.25,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 600,
      peakPower: 2000,
    },
    {
      partNumber: 'BRFE00369',
      lowFreq: 1030,
      highFreq: 1090,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.30,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 500,
      peakPower: 4000,
    },
    {
      partNumber: 'BRFE00370',
      lowFreq: 2000,
      highFreq: 4000,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.80,
      isolation: 14,
      returnLoss: 14,
      forwardPower: 200,
      peakPower: 400,
    },
    {
      partNumber: 'BRFE00371',
      lowFreq: 4000,
      highFreq: 8000,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.5,
      isolation: 18,
      returnLoss: 18,
      forwardPower: 150,
      peakPower: 300,
    },
    {
      partNumber: 'BRFE00372',
      lowFreq: 2700,
      highFreq: 3500,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.35,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 600,
      peakPower: 3000,
    },
    {
      partNumber: 'BRFE00373',
      lowFreq: 2700,
      highFreq: 3100,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.30,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 600,
      peakPower: 3000,
    },
    {
      partNumber: 'BRFE00374',
      lowFreq: 3100,
      highFreq: 3500,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.30,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 600,
      peakPower: 3000,
    },
    {
      partNumber: 'BRFE00375',
      lowFreq: 960,
      highFreq: 1215,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.35,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 600,
      peakPower: 3000,
    },
    {
      partNumber: 'BRFE00376',
      lowFreq: 5200,
      highFreq: 5900,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.45,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 100,
      peakPower: 100,
    },
    {
      partNumber: 'BRFE00377',
      lowFreq: 1200,
      highFreq: 1400,
      lowTemp: -40,
      highTemp: 85,
      insertionLoss: 0.3,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 200,
      peakPower: 400,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">Avionics/Military Products</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[400px]">
            <Image
              src="/32mm circulator.jpg"
              alt="Avionics/Military Circulator"
              fill
              style={{ objectFit: 'contain' }}
              className="rounded-lg"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Our Avionics/Military circulators are designed to meet stringent military and aerospace 
              specifications. These components feature rugged construction, wide temperature 
              range operation, and excellent RF performance for mission-critical applications.
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-primary mb-8">Selection Guide</h2>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Part Number</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Low Freq (MHz)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">High Freq (MHz)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Low temp (°C)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">High temp (°C)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Insertion Loss (dB)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Isolation (dB)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Return Loss (dB)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Forward Power (W)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Peak Power (W)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.partNumber} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{product.partNumber}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.lowFreq}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.highFreq}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.lowTemp}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.highTemp}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.insertionLoss.toFixed(2)}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.isolation}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.returnLoss}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.forwardPower}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">{product.peakPower}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}