import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

type CommerceState = {
  cartItems: number;
  wishlistItems: number;
  walletConnected: boolean;
};

const initialState: CommerceState = {
  cartItems: 2,
  wishlistItems: 4,
  walletConnected: true
};

const commerceSlice = createSlice({
  name: "commerce",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<number | undefined>) => {
      state.cartItems += action.payload ?? 1;
    },
    toggleWishlist: (state) => {
      state.wishlistItems += 1;
    },
    toggleWallet: (state) => {
      state.walletConnected = !state.walletConnected;
    }
  }
});

export const { addToCart, toggleWishlist, toggleWallet } = commerceSlice.actions;

export const store = configureStore({
  reducer: {
    commerce: commerceSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
