
import { Route, Routes } from 'react-router-dom';
import './App.css';
import BasePlan from './pages/BasePlan';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import CompleteProfile from './pages/CompleteProfile';
import VerifyEmail from './pages/VerifyEmail';
import PrivateRoute from './components/auth/PrivateRoute';
import OrgDashboard from './pages/OrgDashboard';


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/'>
        
          <Route index element={
            <PrivateRoute>
              <Home/>
            </PrivateRoute>
          }/>
       
          <Route path='login' element={<Login/>}/>
          <Route path='signUp' element={<SignUp/>}/>
          <Route path='complete-profile' element={<CompleteProfile/>}/>
          <Route path='verify-email' element={<VerifyEmail/>}/>
          <Route path='plan' element={<BasePlan/>}/>
        </Route>
        <Route path="/org/:org_id" element={
          <PrivateRoute>
             <OrgDashboard/>
          </PrivateRoute>
        }/>
      </Routes>
      
    </div>
  );
}

export default App;
