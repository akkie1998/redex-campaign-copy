import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { watcherSaga } from "../sagas/rootSaga";
import cartSlice from "./cart-slice";
import loyalitySlice from "./Loyality-slice";
const sagaMiddleware = createSagaMiddleware();
const store = configureStore({
  reducer: combineReducers({
    cart: cartSlice.reducer,
    loyality: loyalitySlice.reducer,
  }),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(watcherSaga);
export default store;
