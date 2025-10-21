import React, { useState, useEffect } from "react";

export default function CounterApp() {
  const [countX, setCountX] = useState(0);
  const [countY, setCountY] = useState(0);

  // 👉 Side effect: Runs only when countX changes
  useEffect(() => {
    console.log("🔥 Side effect triggered because countX changed!");
  }, [countX]); // dependency only on countX

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-2xl font-bold mb-4">Two Counters Example</h1>

      <div className="flex space-x-6">
        {/* Counter X */}
        <div className="text-center">
          <h2 className="text-xl">Count X: {countX}</h2>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded mt-2 hover:bg-blue-600"
            onClick={() => setCountX(countX + 1)}
          >
            Increment X
          </button>
        </div>

        {/* Counter Y */}
        <div className="text-center">
          <h2 className="text-xl">Count Y: {countY}</h2>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded mt-2 hover:bg-green-600"
            onClick={() => setCountY(countY + 1)}
          >
            Increment Y
          </button>
        </div>
      </div>
    </div>
  );
}
