import { configureStore, UnknownAction } from '@reduxjs/toolkit'
import productsReducer from './productsSlice'
import paymentsReducer from './paymentsSlice'
import ratingsReducer from './ratingsSlice'
import searchReducer from './searchSlice'
import imageSliderReducer from './imageSliderSlice'
import forYouProductsReducer from './forYouProductsSlice'
import trendingProductsReducer from './trendingProductsSlice'
import similarProductsReducer from './similarProductsSlice'
import cartReducer from './cartSlice'
import bannerReducer from './bannerSlice'
import usersReducer from './usersSlice'
import ordersReducer from './orderSlice'
import checkoutReducer from './checkoutSlice'







// Load cart state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('cartState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

// Save cart state to localStorage
const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify(state.cart);
    localStorage.setItem('cartState', serializedState);
  } catch {
    // Ignore write errors
  }
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    payments: paymentsReducer,
    ratings: ratingsReducer,
    search: searchReducer,
    imageSliders: imageSliderReducer,
    forYouProducts: forYouProductsReducer,
    trendingProducts: trendingProductsReducer,
    similarProducts: similarProductsReducer,
    banner: bannerReducer,
    users: usersReducer,
    orders: ordersReducer,
    checkout: checkoutReducer,

  },
  preloadedState: {
    cart: loadState(),
  },
})



store.subscribe(() => {
  saveState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


