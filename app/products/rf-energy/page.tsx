import React from 'react';
import Image from 'next/image';

export default function RFEnergyPage() {
  const products = [
    {
      partNumber: 'BRFE00363',
      lowFreq: 2400,
      highFreq: 2500,
      lowTemp: 10,
      highTemp: 85,
      insertionLoss: 0.15,
      isolation: 24,
      returnLoss: 24,
      forwardPower: 1000,
      peakPower: 1000,
    },
    {
      partNumber: 'BRFE00364',
      lowFreq: 902,
      highFreq: 928,
      lowTemp: 10,
      highTemp: 85,
      insertionLoss: 0.15,
      isolation: 24,
      returnLoss: 24,
      forwardPower: 1000,
      peakPower: 1000,
    },
    {
      partNumber: 'BRFE00365',
      lowFreq: 2400,
      highFreq: 2500,
      lowTemp: 25,
      highTemp: 85,
      insertionLoss: 0.20,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 600,
      peakPower: 600,
    },
    {
      partNumber: 'BRFE00366',
      lowFreq: 5725,
      highFreq: 5875,
      lowTemp: 10,
      highTemp: 85,
      insertionLoss: 0.45,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 100,
      peakPower: 100,
    },
    {
      partNumber: 'BRFE00367',
      lowFreq: 2400,
      highFreq: 2500,
      lowTemp: 10,
      highTemp: 85,
      insertionLoss: 0.35,
      isolation: 23,
      returnLoss: 23,
      forwardPower: 2000,
      peakPower: 2000,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">RF Energy Products</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[400px]">
            <Image
              src="/OD-0071.jpg"
              alt="RF Energy Circulator"
              fill
              style={{ objectFit: 'contain' }}
              className="rounded-lg"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Our RF Energy products are specifically designed for industrial heating, plasma 
              generation, and medical applications. These circulators offer superior power 
              handling and thermal management capabilities, ensuring reliable operation in high-power 
              RF energy systems.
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