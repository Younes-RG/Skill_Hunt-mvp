import api from './api';

// Get user profile
export const getProfile = async () => {
  const response = await api.get('candidates/profile/');
  return response.data.data;
};

// Update user profile with CV file
export const updateProfile = async (formData) => {
  const response = await api.put('candidates/profile/update/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data.data;
};

// Get candidate dashboard data
export const getCandidateData = async () => {
  const response = await api.get('candidates/data/');
  return response.data.data;
};
