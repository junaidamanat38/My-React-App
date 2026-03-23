
import { createSlice } from '@reduxjs/toolkit';


const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cartProducts: [
      {
        image: "/images/products/man1.jpg", name: "Yellow dress", price: 19.99, quantity: 1, category: "Accessories", size: "Medium", color: "Yellow", brand: "Adidas", rating: 3
      },
      {
        image: "/images/products/man2.jpg", name: "Black Long Sleeve Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Black", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man3.jpg", name: "White Men's Suit", price: 15.99, quantity: 1, category: "Suit", size: "Large", color: "White", brand: "Adidas", rating: 4
      },
      {
        image: "/images/products/man4.jpg", name: "White Casual jecket", price: 39.99, quantity: 1, category: "Accessories", size: "Medium", color: "White", brand: "Adidas", rating: 4
      },
      {
        image: "/images/products/man5.jpg", name: "Red Casual Dress", price: 15.99, quantity: 1, category: "T-Shirt", size: "medium", color: "Dark yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man6.jpg", name: "dark shirt", price: 39.99, quantity: 1, category: "Hoodies", size: "Medium", color: "White", brand: "Puma", rating: 4
      },
      { image: "/images/products/man7.jpg", name: "white Men's Suit", price: 19.99, quantity: 1, category: "Suit", size: "Medium", color: "Yellow", brand: "Nike", rating: 3 },
      {
        image: "/images/products/man8.jpg", name: "Dark Yellow T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Dark Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man9.jpg", name: "gray Casual T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man10.jpg", name: "Popular Sports T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man11.jpg", name: "white Cotton T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man12.jpg", name: "Brown Slim Fit T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      }
    ],

    LatestProducts: [
      {
        image: "/images/products/man5.jpg", name: "Red Casual Dress", price: 15.99, quantity: 1, category: "T-Shirt", size: "medium", color: "Dark yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man6.jpg", name: "dark shirt", price: 39.99, quantity: 1, category: "Hoodies", size: "Medium", color: "White", brand: "Puma", rating: 4
      },
      { image: "/images/products/man7.jpg", name: "white Men's Suit", price: 19.99, quantity: 1, category: "Suit", size: "Medium", color: "Yellow", brand: "Nike", rating: 3 },
      {
        image: "/images/products/man8.jpg", name: "Dark Yellow T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Dark Yellow", brand: "Nike", rating: 5
      },

    ],
    PopularProduct: [
      {
        image: "/images/products/man9.jpg", name: "gray Casual T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man10.jpg", name: "Popular Sports T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man11.jpg", name: "white Cotton T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
      {
        image: "/images/products/man12.jpg", name: "Brown Slim Fit T-Shirt", price: 29.99, quantity: 1, category: "T-Shirt", size: "Small", color: "Yellow", brand: "Nike", rating: 5
      },
    ],
    emptyArray: [],
  },
  reducers: {
    addToCart: (state, action) => {

      const existingProduct = state.emptyArray.find(p => p.name === action.payload.name);
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.emptyArray.push({ ...action.payload });
      }
    },
    increment: (state, action) => {
      const product = state.emptyArray.find(p => p.name === action.payload);
      if (product) product.quantity += 1;
    },
    decrement: (state, action) => {
      const product = state.emptyArray.find(p => p.name === action.payload);
      if (product) {
        if (product.quantity > 1) {
          product.quantity -= 1;
        } else {
          state.emptyArray = state.emptyArray.filter((p) => p.name !== action.payload);
        }
      }

    },
    emptyCart: (state) => {
      state.products = [];
    }
  },
});

export const { addToCart, increment, decrement, emptyCart } = cartSlice.actions;
export default cartSlice.reducer;
