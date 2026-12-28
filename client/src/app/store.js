import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // Abhi ke liye ek dummy reducer daal rahe hain taake error na aaye
    dummy: (state = {}) => state, 
  },
});