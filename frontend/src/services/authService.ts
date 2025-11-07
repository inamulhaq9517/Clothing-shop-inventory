import api from './api'; 

// 1. Register
const register = (userData: any) => {
  return api.post('/auth/register', userData);
};

// 2. Login
const login = async (userData: any) => {
  
  const response = await api.post('/auth/login', userData);

  
  if (response.data && response.data.token) {
    
    localStorage.setItem('token', response.data.token);
  }
  
  return response.data; // { user, token }
};

// 3. Logout
const logout = () => {
  
  localStorage.removeItem('token');
  
};

// 4. Get Profile
const getProfile = () => {
  return api.get('/users/profile');
};

// 5. Update Profile
const updateProfile = (profileData: any) => {
  return api.put('/users/profile', profileData);
};

// 6. Forgot Password (Request Token)
const forgotPassword = (email: string) => {
  return api.post('/auth/forgot-password', { email });
};

// 7. Reset Password (Submit new password and token)
const resetPassword = (token: string, password: string) => {
  return api.post(`/auth/reset-password/${token}`, { password });
};


const authService = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  forgotPassword, 
  resetPassword,


};

export default authService;