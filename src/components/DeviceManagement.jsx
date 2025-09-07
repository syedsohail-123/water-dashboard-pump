import React, { useState } from "react";

const DeviceManagement = () => {
  const [showForm, setShowForm] = useState(false);

  const devices = [
    { id: "Pump_a1", parent: "Sump_1", block: "A", type: "Pump", number: 1 },
    { id: "Sump_1", parent: "-", block: "A,B", type: "Sump", number: 1 },
    { id: "Pump_b1", parent: "Sump_1", block: "B", type: "Pump", number: 1 },
    { id: "Valve_a1", parent: "Pump_a1", block: "A", type: "Valve", number: 1 },
    { id: "Valve_a2", parent: "Pump_a1", block: "A", type: "Valve", number: 2 },
    { id: "Tank_a1", parent: "Valve_a1", block: "A", type: "Tank", number: 1 },
  ];

  const [form, setForm] = useState({
    type: "",
    number: "",
    block: "",
    parent: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Device Created:", form);
    setShowForm(false); // close form after submit
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">Device Management</h1>

      {!showForm ? (
        <>
          {/* Add Device Button */}
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 border-2 border-dashed border-blue-400 px-6 py-2 rounded-lg text-blue-500 hover:bg-blue-50"
          >
            Add Device +
          </button>

          {/* Devices Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3 border">Device_Id</th>
                  <th className="p-3 border">Parent_Id</th>
                  <th className="p-3 border">Block_No</th>
                  <th className="p-3 border">Device_Type</th>
                  <th className="p-3 border">DeviceNumber</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((device, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-3 border">{device.id}</td>
                    <td className="p-3 border">{device.parent}</td>
                    <td className="p-3 border">{device.block}</td>
                    <td className="p-3 border">{device.type}</td>
                    <td className="p-3 border">{device.number}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        /* Device Form */
        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white p-6 shadow rounded-lg"
        >
          <h2 className="text-xl font-bold mb-4">Create Device</h2>

          <div>
            <label className="block mb-1 font-medium">Device Type</label>
            <input
              type="text"
              name="type"
              value={form.type}
              onChange={handleChange}
              placeholder="Choose device type"
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Device Number</label>
            <input
              type="number"
              name="number"
              value={form.number}
              onChange={handleChange}
              placeholder="Number"
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Block No</label>
            <input
              type="text"
              name="block"
              value={form.block}
              onChange={handleChange}
              placeholder="Choose block number"
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Parent Id</label>
            <input
              type="text"
              name="parent"
              value={form.parent}
              onChange={handleChange}
              placeholder="Choose parent ID"
              className="w-full border rounded p-2"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Create Device
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default DeviceManagement;
