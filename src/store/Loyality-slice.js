import { createSlice } from "@reduxjs/toolkit";
import { API } from "../pages/utils/constants/APIConstants";

const baseData = (loading, data, error) => ({
  loading,
  data,
  error,
});

const loyalitySlice = createSlice({
  name: "loyality",
  initialState: {
    orderHistoryData: baseData(false),
    offerData: baseData(false),
  },
  reducers: {
    fetchData(state, action) {
      console.log("fetch loyality data--------", action);
      switch (action.payload.method) {
        case API.ORDER_HISTORY:
          return {
            ...state,
            orderHistoryData: baseData(true),
            status: "Loading",
          };
        default:
          return { ...state };
      }
    },
    setData(state, action) {
      console.log("set data---------------", action);
      const { method, data, error } = action.payload;
      switch (method) {
        case API.ORDER_HISTORY:
          return {
            ...state,
            orderHistoryData: baseData(false, data, error),
          };
        default:
          return { ...state };
      }
    },
  },
});

export const loyalityActions = loyalitySlice.actions;
export default loyalitySlice;
