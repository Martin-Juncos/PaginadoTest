import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: [],
  reducers: {
    getproduct: (state, action) => {
      return action.payload;
    },
  },
});

export const { getproduct } = productsSlice.actions;
export default productsSlice.reducer;
