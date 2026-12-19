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

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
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

// In-memory stub data used when no external backend (NEXT_PUBLIC_API_URL) is running.
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    price: 129.99,
    rating: 4.7,
    image: '/placeholder.jpg',
    description: 'Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery life.',
    category: 'Electronics',
    videoId: '',
    stock: 18,
    trending: true,
    foryou: true,
  },
  {
    id: '2',
    name: 'Minimalist Leather Backpack',
    price: 79.5,
    rating: 4.5,
    image: '/placeholder.jpg',
    description: 'Durable everyday backpack with padded laptop sleeve and water-resistant finish.',
    category: 'Fashion',
    videoId: '',
    stock: 12,
    trending: true,
    foryou: true,
  },
  {
    id: '3',
    name: 'Ceramic Pour-Over Coffee Set',
    price: 44.0,
    rating: 4.8,
    image: '/placeholder.jpg',
    description: 'Handcrafted ceramic dripper and glass carafe for smooth morning brews.',
    category: 'Home & Garden',
    videoId: '',
    stock: 25,
    trending: true,
    foryou: true,
  },
  {
    id: '4',
    name: 'Smart Fitness Watch',
    price: 159.0,
    rating: 4.6,
    image: '/placeholder.jpg',
    description: 'Tracks heart rate, sleep, workouts, and notifications with a bright AMOLED display.',
    category: 'Sports',
    videoId: '',
    stock: 9,
    trending: true,
    foryou: true,
  },
  {
    id: '5',
    name: 'Portable Mechanical Keyboard',
    price: 89.99,
    rating: 4.4,
    image: '/placeholder.jpg',
    description: 'Compact 65% mechanical keyboard with hot-swappable switches and USB-C connectivity.',
    category: 'Electronics',
    videoId: '',
    stock: 4,
    trending: true,
    foryou: false,
  },
  {
    id: '6',
    name: 'Botanical Skincare Starter Kit',
    price: 54.0,
    rating: 4.9,
    image: '/placeholder.jpg',
    description: 'Gentle cleanser, hydrating serum, and daily moisturizer formulated for all skin types.',
    category: 'Health & Beauty',
    videoId: '',
    stock: 30,
    trending: false,
    foryou: true,
  },
  {
    id: '7',
    name: 'Wooden Strategy Board Game',
    price: 38.0,
    rating: 4.5,
    image: '/placeholder.jpg',
    description: 'Classic family strategy game crafted from solid beechwood pieces.',
    category: 'Toys & Hobbies',
    videoId: '',
    stock: 15,
    trending: false,
    foryou: true,
  },
  {
    id: '8',
    name: 'Cordless Car Vacuum Cleaner',
    price: 49.99,
    rating: 4.3,
    image: '/placeholder.jpg',
    description: 'Compact high-suction handheld vacuum with crevice and brush attachments.',
    category: 'Automotive',
    videoId: '',
    stock: 20,
    trending: true,
    foryou: false,
  },
];

const mockSliders: ImageSlider[] = [
  { id: 's1', imageUrl: '/background.png', category: 'All' },
  { id: 's2', imageUrl: '/placeholder.jpg', category: 'All' },
  { id: 's3', imageUrl: '/background.png', category: 'Electronics' },
  { id: 's4', imageUrl: '/placeholder.jpg', category: 'Fashion' },
  { id: 's5', imageUrl: '/background.png', category: 'Home & Garden' },
];

const mockBanners: Banner[] = [
  {
    id: 'b1' as '',
    title: 'Seasonal Sale',
    description: 'Save up to 30% on featured picks across every category.',
    category: 'All',
    image: '/placeholder.jpg',
  },
  {
    id: 'b2' as '',
    title: 'Upgrade Your Tech',
    description: 'Discover the latest wireless audio and smart accessories.',
    category: 'Electronics',
    image: '/placeholder.jpg',
  },
];

const mockUsers: User[] = [
  { id: '1', username: 'Admin User', email: 'admin@logycommerce.local', role: 'admin' },
  { id: '2', username: 'Alex Rivera', email: 'alex@logycommerce.local', role: 'user' },
  { id: '3', username: 'Samira Patel', email: 'samira@logycommerce.local', role: 'user' },
];

let mockCart: Cart = {
  id: 'cart-1',
  user: mockUsers[1],
  items: [],
};

const mockOrders: OrderDetail[] = [
  {
    id: 'ORD-1001',
    cartId: 'cart-1',
    cart: {
      id: 'cart-1',
      user: mockUsers[1],
      items: [{ product: mockProducts[0], quantity: 1 }],
    },
    status: 'New',
    shippingDetails: {
      fullName: 'Alex Rivera',
      address: '123 Market St',
      city: 'San Francisco',
      country: 'USA',
      postalCode: 94105,
      contactNumber: 5550100,
    },
    priceDetails: {
      totalPrice: 129.99,
      shippingCharge: 10,
      paymentMethod: 'card',
    },
    user: mockUsers[1],
  },
];

const mockRatings: Record<string, any[]> = {};

let productsStore = [...mockProducts];
let slidersStore = [...mockSliders];
let bannersStore = [...mockBanners];
let ordersStore = [...mockOrders];
let usersStore = [...mockUsers];

export const getProducts = async (): Promise<Product[]> => {
  return [...productsStore];
};

export const getProductById = async (id: String): Promise<Product> => {
  const found = productsStore.find((p) => String(p.id) === String(id));
  if (!found) {
    throw new Error('Product not found');
  }
  return found;
};

export const apiCreateProduct = async (updatedProduct: Product): Promise<Product> => {
  if (updatedProduct.id) {
    productsStore = productsStore.map((p) =>
      String(p.id) === String(updatedProduct.id)
        ? { ...p, ...updatedProduct, price: Number(updatedProduct.price) }
        : p
    );
    return { ...updatedProduct, price: Number(updatedProduct.price) };
  }
  const newProduct: Product = {
    ...updatedProduct,
    id: String(Date.now()),
    price: Number(updatedProduct.price),
    rating: updatedProduct.rating ?? 4.5,
    stock: updatedProduct.stock ?? 10,
  };
  productsStore.push(newProduct);
  return newProduct;
};

export const apiUpdateProduct = async (updatedProduct: Product): Promise<Product> => {
  productsStore = productsStore.map((p) =>
    String(p.id) === String(updatedProduct.id)
      ? { ...p, ...updatedProduct, price: Number(updatedProduct.price) }
      : p
  );
  return { ...updatedProduct, price: Number(updatedProduct.price) };
};

export const apiDeleteProduct = async (id: string): Promise<Product> => {
  const target = productsStore.find((p) => String(p.id) === String(id));
  productsStore = productsStore.filter((p) => String(p.id) !== String(id));
  return target ?? { id, name: '', price: 0, image: '' };
};

export const getCart = async (): Promise<Cart> => {
  return {
    ...mockCart,
    items: [...mockCart.items],
  };
};

export const getOrders = async (type: string): Promise<OrderDetail[]> => {
  if (!type || type === 'All') {
    return [...ordersStore];
  }
  return ordersStore.filter((o) => o.status === type);
};

export const addToYourCart = async (productId: String, quantity: number): Promise<Cart> => {
  const product = productsStore.find((p) => String(p.id) === String(productId));
  if (!product) {
    throw new Error('Product not found');
  }
  const existing = mockCart.items.find((item) => String(item.product.id) === String(productId));
  if (existing) {
    existing.quantity += quantity;
  } else {
    mockCart.items.push({ product, quantity });
  }
  return getCart();
};

export const updateCartItem = async (productId: String, quantity: number): Promise<Cart> => {
  mockCart.items = mockCart.items.map((item) =>
    String(item.product.id) === String(productId) ? { ...item, quantity } : item
  );
  return getCart();
};

export const removeFromCart = async (productId: string): Promise<Cart> => {
  mockCart.items = mockCart.items.filter((item) => String(item.product.id) !== String(productId));
  return getCart();
};

export const login = async (
  email: string,
  _password: string
): Promise<{ accessToken: string; refreshToken: string; id: number; username: string; email: string; role: string }> => {
  const existing = usersStore.find((u) => u.email.toLowerCase() === email.toLowerCase());
  const role = existing?.role || (email.toLowerCase().includes('admin') ? 'admin' : 'user');
  const username = existing?.username || email.split('@')[0] || 'User';
  return {
    accessToken: `mock-access-token-${Date.now()}`,
    refreshToken: `mock-refresh-token-${Date.now()}`,
    id: Number(existing?.id || 1),
    username,
    email,
    role,
  };
};

export const register = async (
  username: string,
  email: string,
  _password: string
): Promise<{ accessToken: string; refreshToken: string; id: number; username: string; email: string; role: string }> => {
  const id = String(usersStore.length + 1);
  const newUser: User = { id, username, email, role: 'user' };
  usersStore.push(newUser);
  return {
    accessToken: `mock-access-token-${Date.now()}`,
    refreshToken: `mock-refresh-token-${Date.now()}`,
    id: Number(id),
    username,
    email,
    role: 'user',
  };
};

export const addRating = async (productId: String, rating: number, comment: string): Promise<any> => {
  const key = String(productId);
  const entry = {
    id: Date.now(),
    productId: key,
    rating,
    comment,
    createdAt: new Date().toISOString(),
  };
  mockRatings[key] = [...(mockRatings[key] || []), entry];
  return entry;
};

export const getRatings = async (productId: String): Promise<any[]> => {
  return [...(mockRatings[String(productId)] || [])];
};

export const createPaymentIntent = async (amount: number): Promise<{ clientSecret: string }> => {
  const response = await fetch('/api/create-payment-intent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount }),
  });
  return response.json();
};

export const setAuthToken = (token: string) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const addUpdateSlider = async (slider: ImageSlider): Promise<ImageSlider> => {
  if (slider.id) {
    slidersStore = slidersStore.map((s) => (s.id === slider.id ? slider : s));
    return slider;
  }
  const newSlider: ImageSlider = { ...slider, id: `s-${Date.now()}` };
  slidersStore.push(newSlider);
  return newSlider;
};

export const getImageSliders = async (category: string): Promise<ImageSlider[]> => {
  if (!category || category === 'All') {
    return [...slidersStore];
  }
  const matching = slidersStore.filter((s) => s.category === category);
  return matching.length > 0 ? matching : slidersStore.filter((s) => s.category === 'All');
};

export const apiDeleteSlider = async (id: string): Promise<Product> => {
  slidersStore = slidersStore.filter((s) => s.id !== id);
  return { id, name: '', price: 0, image: '' };
};

export const getForYouProducts = async (category: string): Promise<Product[]> => {
  return productsStore.filter(
    (p) => p.foryou && (!category || category === 'All' || p.category === category)
  );
};

export const getTrendingProducts = async (category: string): Promise<Product[]> => {
  return productsStore.filter(
    (p) => p.trending && (!category || category === 'All' || p.category === category)
  );
};

export const getSimilarProducts = async (category: string): Promise<Product[]> => {
  if (!category || category === 'All') {
    return [...productsStore];
  }
  return productsStore.filter((p) => p.category === category);
};

export const addUpdateBanner = async (banner: Banner): Promise<Banner> => {
  if (banner.id) {
    bannersStore = bannersStore.map((b) => (b.id === banner.id ? banner : b));
    return banner;
  }
  const newBanner: Banner = { ...banner, id: `b-${Date.now()}` as '' };
  bannersStore.push(newBanner);
  return newBanner;
};

export const getBannerByCategory = async (category: string): Promise<Banner[]> => {
  if (!category || category === 'All') {
    return [...bannersStore];
  }
  return bannersStore.filter((b) => b.category === category || b.category === 'All');
};

export const apiDeleteBanner = async (id: string): Promise<Product> => {
  bannersStore = bannersStore.filter((b) => b.id !== id);
  return { id, name: '', price: 0, image: '' };
};

export const getUsers = async (): Promise<User[]> => {
  return [...usersStore];
};

export const checkOutOrder = async (order: OrderDetail): Promise<OrderDetail> => {
  const newOrder: OrderDetail = {
    ...order,
    id: `ORD-${1000 + ordersStore.length + 1}`,
    status: 'New',
    cart: await getCart(),
  };
  ordersStore.unshift(newOrder);
  mockCart = { ...mockCart, items: [] };
  return newOrder;
};

export const updateOrderStatus = async (orderId: string, status_type: string): Promise<any> => {
  let updated: OrderDetail | undefined;
  ordersStore = ordersStore.map((o) => {
    if (String(o.id) === String(orderId)) {
      updated = { ...o, status: status_type };
      return updated;
    }
    return o;
  });
  return { data: updated };
};

export default api;
