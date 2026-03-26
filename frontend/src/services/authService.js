import api from './api';

// Register user
export const registerUser = async (email, password, confirmPassword, name) => {
  try {
    const response = await api.post('/auth/register', {
      email,
      password,
      confirmPassword,
      name,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    const response = await api.get('/auth/profile');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Update user profile
export const updateUserProfile = async (updateData) => {
  try {
    const response = await api.put('/auth/profile', updateData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Logout user
export const logoutUser = async () => {
  try {
    const response = await api.post('/auth/logout');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};
