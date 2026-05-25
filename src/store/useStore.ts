import { create } from "zustand";
import { Product } from "../data/products";

interface WishlistItem {
  product: Product;
}

interface StoreState {
  wishlist: WishlistItem[];
  selectedBrand: string;
  sortBy: string;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  setSelectedBrand: (brand: string) => void;
  setSortBy: (sort: string) => void;
  isInWishlist: (productId: number) => boolean;
}

export const useStore = create<StoreState>((set, get) => ({
  wishlist: [],
  selectedBrand: "All",
  sortBy: "featured",

  addToWishlist: (product) => {
    set((state) => {
      const exists = state.wishlist.find((item) => item.product.id === product.id);
      if (exists) {
        return {
          wishlist: state.wishlist.filter((item) => item.product.id !== product.id),
        };
      }
      return { wishlist: [...state.wishlist, { product }] };
    });
  },

  removeFromWishlist: (productId) => {
    set((state) => ({
      wishlist: state.wishlist.filter((item) => item.product.id !== productId),
    }));
  },

  setSelectedBrand: (brand) => set({ selectedBrand: brand }),
  setSortBy: (sort) => set({ sortBy: sort }),

  isInWishlist: (productId) => {
    return get().wishlist.some((item) => item.product.id === productId);
  },
}));
