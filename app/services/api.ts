import axios from 'axios';
import { Cart } from '../store/cartSlice';
import { Product } from '../store/productsSlice';
import { Banner } from '../store/bannerSlice';
import { User } from '../store/usersSlice';
import { ImageSlider } from '../store/imageSliderSlice';
import { OrderDetail } from '../store/checkoutSlice';

// Define generic API response class
export class ApiResponse<T> {
  status: string;
  message?: string;
  data?: T;

  constructor(status: string, message?: string, data?: T) {
    this.status = status;
    this.message = message;
    this.data = data;
  }
}

export interface ParsedApiError {
  message: string;
  details: string[];
  fieldErrors: Record<string, string>;
}

const isHtmlString = (value: string) => /^\s*<!doctype|^\s*<html/i.test(value);

const normalizeStatusFailure = (payload: any): boolean => {
  if (!payload || typeof payload !== 'object') return false;
  if (payload.success === false) return true;
  if (typeof payload.status === 'string') {
    const s = payload.status.toLowerCase();
    return s === 'error' || s === 'fail' || s === 'failed';
  }
  return false;
};

export const extractApiError = (
  error: unknown,
  fallback = 'Something went wrong. Please try again.'
): ParsedApiError => {
  const details: string[] = [];
  const fieldErrors: Record<string, string> = {};

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return {
        message: 'The server took too long to respond. Please try again.',
        details,
        fieldErrors,
      };
    }

    if (!error.response) {
      return {
        message: 'Unable to reach the server. Please check your connection and try again.',
        details,
        fieldErrors,
      };
    }

    const payload = error.response.data;

    if (typeof payload === 'string') {
      const trimmed = payload.trim();
      if (trimmed && !isHtmlString(trimmed)) {
        return { message: trimmed, details, fieldErrors };
      }
      return { message: fallback, details, fieldErrors };
    }

    if (payload && typeof payload === 'object') {
      const rawErrors = payload.errors ?? payload.validationErrors;

      if (Array.isArray(rawErrors)) {
        rawErrors.forEach((entry) => {
          if (typeof entry === 'string' && entry.trim()) {
            details.push(entry.trim());
          } else if (entry && typeof entry === 'object') {
            const msg = entry.message || entry.msg;
            const field = entry.field || entry.path || entry.param;
            if (typeof msg === 'string' && msg.trim()) {
              details.push(msg.trim());
              if (typeof field === 'string' && field.trim() && !fieldErrors[field]) {
                fieldErrors[field] = msg.trim();
              }
            }
          }
        });
      } else if (rawErrors && typeof rawErrors === 'object') {
        Object.entries(rawErrors).forEach(([field, val]) => {
          const msg = Array.isArray(val) ? val[0] : val;
          if (typeof msg === 'string' && msg.trim()) {
            details.push(msg.trim());
            fieldErrors[field] = msg.trim();
          }
        });
      }

      const rawMessage =
        (Array.isArray(payload.message) ? payload.message.join('. ') : payload.message) ||
        (typeof payload.error === 'string' ? payload.error : payload.error?.message) ||
        payload.msg ||
        details[0];

      if (typeof rawMessage === 'string' && rawMessage.trim()) {
        const cleanMsg = rawMessage.trim();
        const extraDetails = details.filter((d) => d !== cleanMsg);
        return {
          message: cleanMsg,
          details: extraDetails,
          fieldErrors,
        };
      }
    }

    if (error.response.status >= 500) {
      return {
        message: 'A server error occurred. Please try again in a moment.',
        details,
        fieldErrors,
      };
    }

    return { message: fallback, details, fieldErrors };
  }

  if (error instanceof Error && error.message.trim()) {
    return { message: error.message.trim(), details, fieldErrors };
  }

  return { message: fallback, details, fieldErrors };
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = sessionStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get('/products');
  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
};

export const getProductById = async (id: String): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  const { data } = response.data;
  return data;
};

export const apiCreateProduct = async (updatedProduct: Product): Promise<Product> => {
  const endPoint = updatedProduct.id ? `/products/${updatedProduct.id}` : '/products/';
  const response = await api.post(endPoint, updatedProduct);
  const { data } = response.data;
  return data;
};

export const apiUpdateProduct = async (updatedProduct: Product): Promise<Product> => {
  const response = await api.put(`/products/${updatedProduct.id}`, updatedProduct);
  const { data } = response.data;
  return data;
};

export const apiDeleteProduct = async (id: string): Promise<Product> => {
  const response = await api.delete(`/products/${id}`);
  const { data } = response.data;
  return data;
};

export const getCart = async (): Promise<Cart> => {
  const response = await api.get('/cart');
  const { data } = response.data;
  return data;
};

export const getOrders = async (type: string): Promise<OrderDetail[]> => {
  const response = await api.post('/orders', { type });
  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
};

export const addToYourCart = async (productId: String, quantity: number): Promise<Cart> => {
  const response = await api.post('/cart/add', { productId, quantity });
  const { data } = response.data;
  return data;
};

export const updateCartItem = async (productId: String, quantity: number): Promise<Cart> => {
  const response = await api.put(`/cart/${productId}`, { quantity });
  const { data } = response.data;
  return data;
};

export const removeFromCart = async (productId: string): Promise<Cart> => {
  const response = await api.delete(`/cart/${productId}`);
  const { data } = response.data;
  return data;
};

export const login = async (
  email: string,
  password: string
): Promise<{
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  role: string;
  message?: string;
}> => {
  const response = await api.post('/users/login', { email, password });
  const payload = response.data;
  if (normalizeStatusFailure(payload)) {
    throw new Error(payload?.message || payload?.error || 'Invalid email or password.');
  }
  const data = payload?.data;
  if (!data || !data.accessToken) {
    throw new Error(payload?.message || 'Unable to log in. Please check your credentials.');
  }
  return { ...data, message: payload?.message };
};

export const register = async (
  username: string,
  email: string,
  password: string
): Promise<{
  accessToken?: string;
  refreshToken?: string;
  id?: number;
  username?: string;
  email?: string;
  role?: string;
  message?: string;
}> => {
  const response = await api.post('/users/register', { username, email, password });
  const payload = response.data;
  if (normalizeStatusFailure(payload)) {
    throw new Error(payload?.message || payload?.error || 'Unable to create your account.');
  }
  const data = payload?.data && typeof payload.data === 'object' ? payload.data : {};
  if (!data.accessToken && !payload?.message && !data.id && !data.email) {
    throw new Error('Unable to create your account. Please try again.');
  }
  return { ...data, message: payload?.message };
};

export const forgotPassword = async (
  email: string
): Promise<{ message: string }> => {
  const response = await api.post('/users/forgot-password', { email });
  const payload = response.data;
  if (normalizeStatusFailure(payload)) {
    throw new Error(payload?.message || payload?.error || 'Unable to process password reset request.');
  }
  return {
    message:
      payload?.message ||
      'If an account exists for that email, a password reset link has been sent.',
  };
};

export const addRating = async (
  productId: String,
  rating: number,
  comment: string
): Promise<any> => {
  const response = await api.post('/ratings/add', { productId, rating, comment });
  return response.data;
};

export const getRatings = async (productId: String): Promise<any[]> => {
  const response = await api.get(`/ratings/${productId}`);
  return response.data;
};

export const createPaymentIntent = async (
  amount: number
): Promise<{ clientSecret: string }> => {
  const response = await api.post('/payments/create-payment-intent', { amount });
  return response.data;
};

export const setAuthToken = (token: string) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const addUpdateSlider = async (slider: ImageSlider): Promise<ImageSlider> => {
  const endPoint = slider.id ? `/sliders/update/${slider.id}` : `/sliders/add`;
  const response = await api.post(endPoint, slider);
  const { data } = response.data;
  return data;
};

export const getImageSliders = async (category: string): Promise<any[]> => {
  const response = await api.post(`/sliders`, { category });
  const { data } = response.data;
  return data;
};

export const apiDeleteSlider = async (id: string): Promise<Product> => {
  const response = await api.delete(`/sliders/${id}`);
  const { data } = response.data;
  return data;
};

export const getForYouProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products/for-you-products?category=${category}`);
  const { data } = response.data;
  return data;
};

export const getTrendingProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products/trending-products?category=${category}`);
  const { data } = response.data;
  return data;
};

export const getSimilarProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products?category=${category}`);
  const { data } = response.data;
  return data;
};

export const addUpdateBanner = async (banner: Banner): Promise<Banner> => {
  const endPoint = banner.id ? `/banners/add/${banner.id}` : `/banners/add`;
  const response = await api.post(endPoint, banner);
  const { data } = response.data;
  return data;
};

export const getBannerByCategory = async (category: string): Promise<Banner[]> => {
  const response = await api.post(`/banners`, { category });
  const { data } = response.data;
  return data;
};

export const apiDeleteBanner = async (id: string): Promise<Product> => {
  const response = await api.delete(`/banners/${id}`);
  const { data } = response.data;
  return data;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get('/users');
  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
};

export const checkOutOrder = async (order: OrderDetail): Promise<OrderDetail> => {
  const response = await api.post('/cart/checkoutOrder', order);
  const { data } = response.data;
  return data;
};

export const updateOrderStatus = async (
  orderId: string,
  status_type: string
): Promise<any> => {
  const response = await api.put(`/orders/${orderId}`, { status_type });
  const { data } = response.data;
  return data;
};

export default api;
