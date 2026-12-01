import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ARPage from './pages/ARPage';  // Import the AR page
import AboutPage from './pages/About';
import HealthWellness from './components/HealthWellness';
import './styles/global.css';
import Login from './pages/Login';
import SignupForm from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {

  // const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div>
      
        {/* Define your routes */}
        <Routes>
          <Route path="/" element={<Home />} />   Home Page
          {/* <Route path="/" element={
          isLoggedIn ? (
            <HomePage onLogout={() => setIsLoggedIn(false)} />
          ) : (
            <Navigate to="/" />
          )
        } /> */}
          <Route path="/login" element={<Login />} />  
          <Route path="/signup" element={<SignupForm />} />  
          <Route path="/ar" element={<ARPage />} /> {/* AR Page */}
          <Route path="/about" element={<AboutPage />} /> {/* About Page */}
          <Route path="/health-wellness" element={<HealthWellness />} />
          <Route path='/admin' element= {<AdminDashboard />}></Route>
        </Routes>
      </div>
    </Router>
  );
};

export default App;
