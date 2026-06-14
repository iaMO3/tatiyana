"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./catalog";

export type CartItem = {
  sku: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  compareAt?: number;
  color: string;
  size: string;
  quantity: number;
};

type CommerceState = {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  coupon?: string;
  addToCart: (product: Product, color: string, size: string, quantity?: number) => void;
  updateQuantity: (sku: string, color: string, size: string, quantity: number) => void;
  removeFromCart: (sku: string, color: string, size: string) => void;
  toggleWishlist: (slug: string) => void;
  addRecent: (slug: string) => void;
  setCoupon: (coupon?: string) => void;
  clearCart: () => void;
};

export const useCommerceStore = create<CommerceState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      recentlyViewed: [],
      addToCart: (product, color, size, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find(
            (item) => item.sku === product.sku && item.color === color && item.size === size
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item === existing ? { ...item, quantity: item.quantity + quantity } : item
              )
            };
          }
          return {
            cart: [
              ...state.cart,
              {
                sku: product.sku,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
                compareAt: product.compareAt,
                color,
                size,
                quantity
              }
            ]
          };
        }),
      updateQuantity: (sku, color, size, quantity) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.sku === sku && item.color === color && item.size === size
                ? { ...item, quantity }
                : item
            )
            .filter((item) => item.quantity > 0)
        })),
      removeFromCart: (sku, color, size) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.sku === sku && item.color === color && item.size === size)
          )
        })),
      toggleWishlist: (slug) =>
        set((state) => ({
          wishlist: state.wishlist.includes(slug)
            ? state.wishlist.filter((item) => item !== slug)
            : [...state.wishlist, slug]
        })),
      addRecent: (slug) =>
        set((state) => ({
          recentlyViewed: [slug, ...state.recentlyViewed.filter((item) => item !== slug)].slice(0, 8)
        })),
      setCoupon: (coupon) => set({ coupon }),
      clearCart: () => set({ cart: [], coupon: undefined })
    }),
    { name: "tatiyana-commerce" }
  )
);

export const cartTotals = (cart: CartItem[], coupon?: string) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = coupon?.toUpperCase() === "WELCOME10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 0 && subtotal < 50000 ? 3000 : 0;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
};
