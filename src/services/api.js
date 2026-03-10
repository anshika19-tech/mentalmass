import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000' });

export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const analyzeFace = (data) => api.post('/analyze/face', data);
export const analyzeText = (data) => api.post('/analyze/text', data);
export const calculateScore = (data) => api.post('/score/calculate', data);
export const getRecommendation = (score) => api.get(`/recommendations?score=${score}`);
export const getTrendData = () => api.get('/trends');
export const getEmotionStats = () => api.get('/emotions/stats');
export const getHistory = () => api.get('/history');
export const saveAssessment = (data) => api.post('/assessment/save', data);
export const getJournalHistory = () => api.get('/journal');
export const exportReport = () => api.get('/report/export', { responseType: 'blob' });

export default api;
