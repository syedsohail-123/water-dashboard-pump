import React from 'react'

const Dashboard = () => {
  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 mb-6">
        Block Filter
      </button>

      <div className="border rounded-lg p-10 text-center bg-gray-100">
        <h2 className="text-lg font-semibold">Block devices</h2>
        <p className="text-gray-600">With controls</p>
      </div>
    </div>
  );
}

export default Dashboard