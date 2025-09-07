import React from 'react'
const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "users", label: "User Management" },
    { id: "devices", label: "Device Management" },
  ];
const SideBar = ({step,setStep}) => {

  return (
    <div className="h-screen w-64 bg-gray-800 text-white flex flex-col p-4">
      <h2 className="text-xl font-bold mb-6">My App</h2>
      <ul className="space-y-3">
        {menuItems.map((item) => (
          <li
            key={item.id}
            onClick={() => setStep(item.id)}
            className={`cursor-pointer px-4 py-2 rounded-lg transition 
              ${
                step === item.id
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-700"
              }`}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SideBar