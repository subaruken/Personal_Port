import React from 'react';
import { useState } from "react";

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);
  const certificates = [
    { title: "Switching and Routing", image: "/public/Switch.png" },
    { title: "Introduction to Networking", image: "/public/Intro.png" },
  ];

  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold text-purple-900">Certificates</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {certificates.map((cert, index) => (
          <div key={index} className="border rounded-lg shadow p-4 bg-white text-center">
            <img 
              src={cert.image} 
              alt={cert.title} 
              className="w-full h-auto rounded mb-2"
            />
            <p className="font-medium mb-2">{cert.title}</p>
            <button 
              onClick={() => setSelectedCert(cert)} 
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 transition-colors duration-300"
            >
              View Certificate
            </button>
          </div>
        ))}
      </div>
      {/* Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg relative max-w-3xl w-full">
            {/* X button */}
            <button 
              onClick={() => setSelectedCert(null)} 
              className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold"
            > 
              ×
            </button>
            <img 
              src={selectedCert.image} 
              alt={selectedCert.title} 
              className="w-full h-auto rounded"
            />
            <p className="mt-2 text-center font-medium">{selectedCert.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;
