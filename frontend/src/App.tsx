import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage'; 
import ResetPasswordPage from './pages/ResetPasswordPage'; 
import DashboardPage from './pages/DashboardPage'; 
import ProfilePage from './pages/ProfilePage';
import PrivateRoute from './components/PrivateRoute'; 

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} /> 
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} /> 
      
      {/* Private Routes */}
      <Route element={<PrivateRoute />}> 
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} /> 
    </Routes>
  );
}


export default App;