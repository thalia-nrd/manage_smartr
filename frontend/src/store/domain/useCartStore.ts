import { StateCreator } from 'zustand';
import { Store } from '..';

export interface CartState {
  cartPdfIds: string[];
  addToCart: (pdfId: string) => void;
  removeFromCart: (pdfId: string) => void;
  clearCart: () => void;
  isInCart: (pdfId: string) => boolean;
}

export const createCartSlice: StateCreator<Store, [], [], CartState> = (
  set,
  get
) => ({
  cartPdfIds: [],
  addToCart: (pdfId: string) => {
    set((state: Store) => {
      if (state.cart.cartPdfIds.includes(pdfId)) {
        return state;
      }
      return {
        ...state,
        cart: {
          ...state.cart,
          cartPdfIds: [...state.cart.cartPdfIds, pdfId],
        },
      };
    });
  },
  removeFromCart: (pdfId: string) => {
    set((state: Store) => ({
      ...state,
      cart: {
        ...state.cart,
        cartPdfIds: state.cart.cartPdfIds.filter((id) => id !== pdfId),
      },
    }));
  },
  clearCart: () => {
    set((state: Store) => ({
      ...state,
      cart: {
        ...state.cart,
        cartPdfIds: [],
      },
    }));
  },
  isInCart: (pdfId: string) => {
    return get().cart.cartPdfIds.includes(pdfId);
  },
});
