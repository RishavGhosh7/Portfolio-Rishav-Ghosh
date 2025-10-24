import React from "react";

const DebugInfo = () => {
  return (
    <div className="fixed top-4 right-4 z-50 bg-black bg-opacity-75 text-white p-4 rounded-lg text-sm">
      <div>React: Working ✓</div>
      <div>Tailwind: Working ✓</div>
      <div>Time: {new Date().toLocaleTimeString()}</div>
    </div>
  );
};

export default DebugInfo;
