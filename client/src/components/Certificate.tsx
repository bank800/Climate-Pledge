import React from "react";

interface CertificateProps {
  name: string;
  commitments: string[];
  onClose: () => void;
}

const Certificate: React.FC<CertificateProps> = ({ name, commitments, onClose }) => {
  const stars = "⭐".repeat(Math.min(commitments.length, 5));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-[90%] max-w-md text-center relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-4 text-gray-500 hover:text-red-600"
        >
          ✖
        </button>
        <h2 className="text-2xl font-bold text-green-700 mb-3">
          🌍 Climate Action Certificate
        </h2>
        <p className="text-gray-700 mb-4">Awarded to</p>
        <h3 className="text-3xl font-semibold text-green-800 mb-2">{name}</h3>
        <p className="text-gray-600 italic mb-4">"Cool Enough to Care!"</p>

        <div className="text-yellow-500 text-2xl mb-4">{stars}</div>

        <p className="text-sm text-gray-600 mb-3">Your Commitments:</p>
        <ul className="text-sm text-left mx-auto max-w-[250px] mb-6">
          {commitments.map((c, i) => (
            <li key={i}>• {c}</li>
          ))}
        </ul>

        <p className="text-xs text-gray-500 mt-4">
          Issued by Climate Action Pledge Microsite 🌿
        </p>
      </div>
    </div>
  );
};

export default Certificate;
