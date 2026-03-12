// API配置 - 根据环境使用不同的后端地址
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://claw-ai-voice-customizer-production.up.railway.app'
  : 'http://localhost:5001';

export default {
  baseURL: API_BASE_URL,
  endpoints: {
    uploadVoice: '/api/upload-voice',
    songTemplates: '/api/song-templates',
    createOrder: '/api/create-order',
    health: '/health'
  }
};