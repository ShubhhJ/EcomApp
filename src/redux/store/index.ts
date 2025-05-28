import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../slice/productSlice';
import wishListReducer from '../slice/WishListSlice';

const store = configureStore({
  reducer: {
    products: productReducer,
    wishlist: wishListReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;