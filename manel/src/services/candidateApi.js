import api from './api'; // Ton instance Axios configurée avec withCredentials

const candidateService = {
  
  // --- PROFIL ---
  // Appelle ta vue : candidate_profile_get
  getProfile: async () => {
    const response = await api.get('/candidates/profile/');
    return response.data.data; // On extrait le champ "data" de ta réponse Django
  },

  // Appelle ta vue : candidate_profile_put
  updateProfile: async (profileData) => {
    const response = await api.put('/candidates/profile/', profileData);
    return response.data.data;
  },

  // --- STATS / DATA ---
  // Appelle ta vue : candidate_data_get
  getCandidateData: async () => {
    const response = await api.get('/candidates/data/');
    return response.data.data;
  },

  // --- TESTS SAUVEGARDÉS ---
  // Appelle ta vue : saved_tests_get
  getSavedTests: async () => {
    const response = await api.get('/candidates/saved-tests/');
    return response.data.data;
  },

  // Appelle ta vue : saved_tests_post
  saveTest: async (testId) => {
    const response = await api.post(`/candidates/saved-tests/${testId}/`);
    return response.data;
  },

  // --- SOUMISSIONS (TESTS PASSÉS) ---
  // Appelle ta vue : submissions_get
  getSubmissions: async () => {
    const response = await api.get('/candidates/submissions/');
    return response.data.data;
  },

  // Appelle ta vue : submissions_post
  submitTest: async (testId, flag) => {
    const response = await api.post(`/candidates/submissions/${testId}/`, {
      submitted_flag: flag
    });
    return response.data;
  },

  // --- RÉCUPÉRER LE FLAG D'UN TEST ---
  // Appelle ta vue : get_test_flag
  getTestFlag: async (testId) => {
    const response = await api.get(`/candidates/test-flag/${testId}/`);
    return response.data.data;
  }
};

export default candidateService;