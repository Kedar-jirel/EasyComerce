import axios from 'axios';
import { Cart, CartItemType } from '../store/cartSlice';
import { Product, updateProduct } from '../store/productsSlice';
import { Banner } from '../store/bannerSlice';
import { User } from '../store/usersSlice';
import { stat } from 'fs';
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



// const API_URL = 'https://ecommercebackend-xtv3.onrender.com/api';

const API_URL = 'http://localhost:3001/api';


const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    console.log("Token",token)
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return String(error);
};

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get('/products');
  const {status, message, data} = response.data;
  return data;
};

export const getProductById = async (id: String): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  const {status, message, data} = response.data;
  return data;
};

export const apiCreateProduct = async (updatedProduct: Product): Promise<Product> => {
  let endPoint = '';
  if (updatedProduct.id) {
    endPoint = `/products/${updatedProduct.id}`;
  } else {
    endPoint = '/products/';
  }
    const response = await api.post(endPoint, updatedProduct);
    const { status, message, data } = response.data;
    return data;
};

export const apiUpdateProduct = async (updatedProduct: Product): Promise<Product> => {
  const response = await api.put(`/products/${updatedProduct.id}`, updatedProduct);
  const { status, message, data } = response.data;
  return data;
};

export const apiDeleteProduct = async(id: string): Promise<Product> => {
  const response = await api.delete(`/products/${id}`);
  const { status, message, data } = response.data;
  return data;
};


export const getCart = async (): Promise<Cart> => {
  const response = await api.get('/cart');
  const {status, message, data} = response.data;
  return data;
};

export const getOrders = async (type : string): Promise<OrderDetail[]> => {
  const response = await api.post('/orders', {type});
  const {status, message, data} = response.data;
  console.log(data);
  return data;
};

export const addToYourCart = async (productId: String, quantity: number): Promise<Cart> => {
  const response = await api.post('/cart/add', { productId, quantity });
  const {status ,  message, data} = response.data;
  return data;
};

export const updateCartItem = async (productId: String, quantity: number): Promise<Cart> => {
  console.log("ApiProductId",productId );
  const response = await api.put(`/cart/${productId}`, { quantity });
  const {status ,  message, data} = response.data;
  return data;
};

export const removeFromCart = async (productId: string): Promise<Cart> => {
  const response = await api.delete(`/cart/${productId}`);
  const {status ,  message, data} = response.data;
  return data;
};

export const login = async (email: string, password: string): Promise<{ accessToken: string, refreshToken: string, id: number; username: string; email: string, role:string }> => {
  const response = await api.post('/users/login', { email, password });
  const{status,message, data} = response.data;
  return data;
};

export const register = async (username: string, email: string, password: string): Promise<{ accessToken: string, refreshToken: string, id: number; username: string; email: string, role:string}> => {
  const response = await api.post('/users/register', { username, email, password });
  const{status,message, data} = response.data;
  console.log(data);
  return data;
};

export const addRating = async (productId: String, rating: number, comment: string): Promise<any> => {
  const response = await api.post('/ratings/add', { productId, rating, comment });
  return response.data;
};

export const getRatings = async (productId: String): Promise<any[]> => {
  const response = await api.get(`/ratings/${productId}`);
  return response.data;
};

export const createPaymentIntent = async (amount: number): Promise<{ clientSecret: string }> => {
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
  let endPoint = '';
  if(slider.id){
    endPoint = `/sliders/update/${slider.id}`;
  }else{
    endPoint = `/sliders/add`;
  }
  const response = await api.post(endPoint,slider);
  const {status, message, data} = response.data;
  return data;
};

export const getImageSliders = async (category:string): Promise<any[]> => {
  const response = await api.post(`/sliders`, {category});
  const {status, message, data} = response.data;
  return data;
};

export const apiDeleteSlider = async(id: string): Promise<Product> => {
  const response = await api.delete(`/sliders/${id}`);
  const { status, message, data } = response.data;
  return data;
};

export const getForYouProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products/for-you-products?category=${category}`);
  const {status, message, data} = response.data;
  return data;
};

export const getTrendingProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products/trending-products?category=${category}`);
  const {status, message, data} = response.data;
  return data;
};


export const getSimilarProducts = async (category: string): Promise<Product[]> => {
  const response = await api.get(`/products?category=${category}`);
  const {status, message, data} = response.data;
  return data;
};


export const addUpdateBanner = async (banner: Banner): Promise<Banner> => {
  let endPoint = '';
  if(banner.id){
    endPoint = `/banners/add/${banner.id}`;
  }else{
    endPoint = `/banners/add`;
  }
  const response = await api.post(endPoint,banner);
  const {status, message, data} = response.data;
  return data;
};

export const getBannerByCategory = async (category: string): Promise<Banner[]> => {
  const response = await api.post(`/banners`,{category});
  const {status, message, data} = response.data;
  return data;
};


export const apiDeleteBanner = async(id: string): Promise<Product> => {
  const response = await api.delete(`/banners/${id}`);
  const { status, message, data } = response.data;
  return data;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get('/users');
  return response.data;
};


export const checkOutOrder = async (order: OrderDetail): Promise<OrderDetail> => {
  const response = await api.post('/cart/checkoutOrder',order);
  const {status, message, data} = response.data;
  return data;
};


export const updateOrderStatus = async (orderId: string, status_type: string): Promise<any> => {
  const response = await api.put(`/orders/${orderId}`, { status_type });
   const {status, message, data} = response.data;
   return data;
};

export default api;



