import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: [],
  addToCart: (item) => set((state) => {
    const existingIndex = state.cart.findIndex(
      (cartItem) => cartItem.id === item.id && cartItem.portion === item.portion && cartItem.spiceLevel === item.spiceLevel
    );
    if (existingIndex !== -1) {
      const newCart = [...state.cart];
      newCart[existingIndex].quantity += item.quantity;
      return { cart: newCart };
    }
    return { cart: [...state.cart, item] };
  }),
  removeFromCart: (index) => set((state) => {
    const newCart = [...state.cart];
    newCart.splice(index, 1);
    return { cart: newCart };
  }),
  updateQuantity: (index, quantity) => set((state) => {
    const newCart = [...state.cart];
    newCart[index].quantity = quantity;
    return { cart: newCart };
  }),
  clearCart: () => set({ cart: [] })
}));
