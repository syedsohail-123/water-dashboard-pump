import React from 'react'
import { useNavigate } from 'react-router-dom'

const BasePlan = () => {
  const navigate = useNavigate()
  const handleSubmit =async ()=>{
      navigate("/home")
  }
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-4">
      <div className="flex flex-col items-center justify-between rounded-2xl shadow-lg border border-gray-200 w-[350px] h-[450px] bg-white p-6 transition-transform duration-300 hover:scale-105">
        <div className="flex flex-col items-center text-center space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">Base Plan</h1>
          <p className="text-gray-600 text-sm">
            A simple plan for getting started. Perfect for individuals or small teams.
          </p>
          <p className="text-3xl font-extrabold text-gray-900">$0<span className="text-lg font-medium">/mo</span></p>
        </div>

        <ul className="space-y-2 text-gray-700 text-sm mt-4">
          <li>✔️ Access to basic features</li>
       
        </ul>

        <button onClick={handleSubmit} className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-md hover:opacity-90 transition">
          Subscribe
        </button>
      </div>
    </div>
  )
}

export default BasePlan
