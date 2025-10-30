import { useState } from "react";
import KPIs from "./components/KPIs";
import PledgeForm from "./components/PledgeForm";
import PledgeWall from "./components/PledgeWall";

function App() {
  const [reload, setReload] = useState(false);

  const refreshPledges = () => setReload(!reload);

  return (
    <div className="min-h-screen bg-green-100 p-8">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-green-800">
          🌎 Climate Action Pledge Microsite
        </h1>
        <p className="text-gray-700">
          Together, our small actions can make a big difference.
        </p>
      </header>

      <KPIs />
      <PledgeForm onSubmitSuccess={refreshPledges} />
      <PledgeWall key={reload ? "reload1" : "reload2"} />
      <footer className="text-center text-gray-600 text-sm mt-10 border-t pt-4">
      📜 <strong>Privacy Note:</strong> Your email and mobile number (if collected)
      are used only for verification and engagement purposes.
      They will <strong>never</strong> be shared publicly.
    </footer>
    </div>
  );
}

export default App;
