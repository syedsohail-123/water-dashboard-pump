import React from 'react'

const UserManagement = () => {
     const users = [
    { id: "user-1", role: "Admin" },
    { id: "user-2", role: "Guest" },
    { id: "user-3", role: "Admin" },
    { id: "user-4", role: "Controller" },
  ];
  return (
     <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      <h2 className="text-lg font-semibold mb-4">Users</h2>

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex justify-between items-center border rounded-lg p-3 bg-white shadow"
          >
            <span className="font-medium">{user.id}</span>
            <span className="text-gray-600">{user.role}</span>
            <button className="text-blue-500 hover:underline">Options</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserManagement