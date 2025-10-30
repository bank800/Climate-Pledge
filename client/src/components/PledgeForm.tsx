import React, { useState } from "react";
import Certificate from "./Certificate";

const commitmentOptions = [
  "Reduce plastic use",
  "Plant a tree",
  "Conserve electricity",
  "Use public transport",
  "Recycle waste",
  "Educate others about climate change",
];

const PledgeForm: React.FC<{ onSubmitSuccess: () => void }> = ({ onSubmitSuccess }) => {
  const [name, setName] = useState("");
  const [commitments, setCommitments] = useState<string[]>([]);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleCommitmentChange = (c: string) => {
    setCommitments((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || commitments.length === 0) {
      alert("Please enter your name and select at least one commitment!");
      return;
    }
    
    const API_URL = import.meta.env.VITE_API_URL;

    await fetch(`${API_URL}/addPledge`, {

      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, action: commitments.join(", ") }),
    });

    setShowCertificate(true);
    onSubmitSuccess();
    setName("");
    setCommitments([]);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md mt-8 relative">
      <h2 className="text-xl font-bold mb-4 text-green-700">Take the Pledge 🌍</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 border rounded-md"
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="mt-3">
          <p className="font-semibold text-gray-700 mb-1">Select your commitments:</p>
          {commitmentOptions.map((c) => (
            <label key={c} className="block">
              <input
                type="checkbox"
                checked={commitments.includes(c)}
                onChange={() => handleCommitmentChange(c)}
              />{" "}
              {c}
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
        >
          Submit Pledge
        </button>
      </form>

      {showCertificate && (
        <Certificate
          name={name}
          commitments={commitments}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};

export default PledgeForm;
