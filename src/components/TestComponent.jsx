import React from "react";

const TestComponent = () => {
  return (
    <div className="w-full h-screen bg-primary flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-white text-4xl font-bold mb-4">Portfolio Test</h1>
        <p className="text-secondary text-xl">
          If you can see this, React is working!
        </p>
        <div className="mt-8">
          <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default TestComponent;
