import axios from 'axios'
import { store } from './storeProxy'
import { logout } from '../store/slices/authSlice'
import { isTokenExpired } from '../utils/auth'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  withCredentials: false,
  timeout: 15000
})

http.interceptors.request.use((config) => {
  const state = store.getState()
  const token = state.auth.token
  if (token) {
    if (isTokenExpired(token)) {
      store.dispatch(logout())
      return Promise.reject(new Error('Session expired. Please login again.'))
    }
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status
    if (status === 401) {
      store.dispatch(logout())
    }
    return Promise.reject(err)
  }
)

export default http
