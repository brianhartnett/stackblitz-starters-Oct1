import React from 'react';
import Image from 'next/image';

export default function SevenMMSMTPage() {
  const products = [
    {
      partNumber: 'BRFE00348',
      lowFreq: 1805,
      highFreq: 1880,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.35,
      isolation: 18,
      returnLoss: 18,
      forwardPower: 30,
      peakPower: 150,
    },
    {
      partNumber: 'BRFE00349',
      lowFreq: 2110,
      highFreq: 2170,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.35,
      isolation: 19,
      returnLoss: 19,
      forwardPower: 30,
      peakPower: 50,
    },
    {
      partNumber: 'BRFE00350',
      lowFreq: 2300,
      highFreq: 2400,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.35,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 30,
      peakPower: 150,
    },
    {
      partNumber: 'BRFE00351',
      lowFreq: 2496,
      highFreq: 2690,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.35,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 30,
      peakPower: 150,
    },
    {
      partNumber: 'BRFE00352',
      lowFreq: 3300,
      highFreq: 3800,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.40,
      isolation: 19,
      returnLoss: 19,
      forwardPower: 30,
      peakPower: 150,
    },
    {
      partNumber: 'BRFE00353',
      lowFreq: 4400,
      highFreq: 5000,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.40,
      isolation: 18,
      returnLoss: 18,
      forwardPower: 20,
      peakPower: 20,
    },
    {
      partNumber: 'BRFE00354',
      lowFreq: 5150,
      highFreq: 5925,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.40,
      isolation: 18,
      returnLoss: 18,
      forwardPower: 20,
      peakPower: 20,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">7mm SMT Circulators</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[400px]">
            <Image
              src="/7mm2.jpg"
              alt="7mm SMT Circulator"
              fill
              style={{ objectFit: 'contain' }}
              className="rounded-lg"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Our 7mm SMT circulators are designed for wireless infrastructure applications. 
              These components feature low insertion loss and excellent return loss/isolation 
              performance, all in an industry-leading small SMT package.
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