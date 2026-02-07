import axios from 'axios';

const api = axios.create({
  baseURL: 'https://geinca.com/Edusecure/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
