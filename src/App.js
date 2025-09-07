
import { Route, Routes } from 'react-router-dom';
import './App.css';
import BasePlan from './pages/BasePlan';
import Home from './pages/Home';
import Login from './pages/Login';


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/'>
          <Route path='home' element={<Home/>}/>
          <Route index element={<Login/>}/>
          <Route path='plan' element={<BasePlan/>}/>
        </Route>
      </Routes>
      
    </div>
  );
}

export default App;
