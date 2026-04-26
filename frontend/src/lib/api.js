import axios from 'axios'

const getBase = () => {
  try { return import.meta.env.VITE_API_URL || 'http://localhost:5000' } catch(e) { return 'http://localhost:5000' }
}
const api = axios.create({ baseURL: getBase() })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
