import React, { useEffect, useState } from "react";

interface Pledge {
  id: number;
  name: string;
  action: string;
}

const PledgeWall: React.FC = () => {
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPledges = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/getPledges`);
      const data = await res.json();
      setPledges(data);
    } catch (err) {
      console.error("Error loading pledges:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPledges();
  }, []);

  return (
    <div className="p-6 bg-green-50 rounded-xl shadow-md mt-8">
      <h2 className="text-xl font-bold mb-4 text-green-800">🌱 Public Pledge Wall</h2>
      {loading ? (
        <p>Loading...</p>
      ) : pledges.length === 0 ? (
        <p>No pledges yet — be the first!</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-green-200">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {pledges.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.id}</td>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PledgeWall;
