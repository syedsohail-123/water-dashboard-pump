import React, { useState } from 'react'
import SideBar from '../components/SideBar';
import Dashboard from '../components/Dashboard';
import UserManagement from '../components/UserManagement';
import DeviceManagement from '../components/DeviceManagement';

const OrgDashboard = () => {
 const [step,setStep] = useState("dashboard"); 
    // 1 for dashboard
    // 2 for device management
    // 3 for user management
  return (
    <div className=" flex">
        <SideBar step={step} setStep={setStep}/>
        {step === "dashboard" && <Dashboard/>}
        {step === "users" && <UserManagement/>}
        {step === "devices" && <DeviceManagement/>}
        
    </div>
  )
}

export default OrgDashboard



