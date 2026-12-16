import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8080/api' });

export function readError(error) {
  if (error.response) {
    const body = error.response.data;
    return typeof body === 'string' ? body : (body?.message || JSON.stringify(body));
  }
  return 'Cannot reach the server. Is Spring Boot running?';
}
export default api;