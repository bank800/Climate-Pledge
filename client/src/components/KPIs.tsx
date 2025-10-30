import React, { useEffect, useState } from "react";

interface Pledge {
  id: number;
  name: string;
  action: string;
}

const KPIs: React.FC = () => {
  const [pledgeCount, setPledgeCount] = useState(0);
  const target = 1000000;

  const fetchPledges = async () => {
    try {
      const res = await fetch("/api/pledges");
      const data: Pledge[] = await res.json();
      setPledgeCount(data.length);
    } catch (err) {
      console.error("Failed to load KPIs:", err);
    }
  };

  useEffect(() => {
    fetchPledges();
    const interval = setInterval(fetchPledges, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  const progress = Math.min((pledgeCount / target) * 100, 100);

  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-6 shadow-md mt-6">
      <h2 className="text-2xl font-bold text-green-800 mb-4">🌿 Live Pledge KPIs</h2>
      <div className="text-gray-700 mb-2">
        <strong>Target:</strong> {target.toLocaleString()} pledges
      </div>
      <div className="text-gray-700 mb-2">
        <strong>Achieved:</strong> {pledgeCount.toLocaleString()} pledges
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
        <div
          className="bg-green-500 h-4 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-500 mt-2">
        {progress.toFixed(2)}% of goal achieved!
      </p>
    </div>
  );
};

export default KPIs;
