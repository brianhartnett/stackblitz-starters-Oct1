import React from 'react';
import Image from 'next/image';

export default function TenMMSMTPage() {
  const products = [
    {
      partNumber: 'BRFE00355',
      size: '7mm',
      lowFreq: 925,
      highFreq: 960,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.50,
      isolation: 16,
      returnLoss: 16,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00497',
      size: '10mm',
      lowFreq: 945,
      highFreq: 960,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.40,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 50,
      peakPower: 100,
    },
    {
      partNumber: 'BRFE00348',
      size: '7mm',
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
      partNumber: 'BRFE00356',
      size: '10mm',
      lowFreq: 1805,
      highFreq: 1880,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00349',
      size: '7mm',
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
      partNumber: 'BRFE00431',
      size: '15mm',
      lowFreq: 2110,
      highFreq: 2170,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.25,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 70,
      peakPower: 500,
    },
    {
      partNumber: 'BRFE00357',
      size: '10mm',
      lowFreq: 2110,
      highFreq: 2170,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 22,
      returnLoss: 22,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00350',
      size: '7mm',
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
      partNumber: 'BRFE00358',
      size: '10mm',
      lowFreq: 2300,
      highFreq: 2400,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 22,
      returnLoss: 22,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00351',
      size: '7mm',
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
      partNumber: 'BRFE00359',
      size: '10mm',
      lowFreq: 2496,
      highFreq: 2690,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 22,
      returnLoss: 22,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00352',
      size: '7mm',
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
      partNumber: 'BRFE00360',
      size: '10mm',
      lowFreq: 3300,
      highFreq: 3800,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 21,
      returnLoss: 21,
      forwardPower: 60,
      peakPower: 200,
    },
    {
      partNumber: 'BRFE00353',
      size: '7mm',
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
      partNumber: 'BRFE00361',
      size: '10mm',
      lowFreq: 4400,
      highFreq: 5000,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 21,
      returnLoss: 21,
      forwardPower: 40,
      peakPower: 40,
    },
    {
      partNumber: 'BRFE00354',
      size: '7mm',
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
      partNumber: 'BRFE00362',
      size: '10mm',
      lowFreq: 5150,
      highFreq: 5925,
      lowTemp: -40,
      highTemp: 110,
      insertionLoss: 0.30,
      isolation: 20,
      returnLoss: 20,
      forwardPower: 40,
      peakPower: 40,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-12">SMT Circulators</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[400px]">
            <Image
              src="/10mm circulator.jpg"
              alt="10mm SMT Circulator"
              fill
              style={{ objectFit: 'contain' }}
              className="rounded-lg"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Our SMT circulators are specifically engineered for surface mount 
              applications, offering reliable performance in a compact form factor. These 
              components maintain excellent RF characteristics while providing easy integration 
              into modern PCB designs.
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
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Size (mm)</th>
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
                <td className="px-4 py-3 text-sm text-gray-900 text-center font-medium">{product.size.replace('mm', '')}</td>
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