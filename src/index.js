import React from "react";
import ReactDOM from "react-dom";
import "./index.scss";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
// import "antd/dist/antd.css";
import axios from "axios";
import "./assest/fonts/Oswald/static/Oswald-Bold.ttf";
import { Provider } from "react-redux";
// import { createStore } from "redux";
// import rootReducer from "./store/reducer";

import store from './store/index';

// const store = createStore(rootReducer);

axios.interceptors.request.use(
  (req) => {
    // const token = localStorage.getItem("access_token");
    const token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOlwvXC9zdGFnaW5nLWFwaS5yZWRkZXhwb3J0YWwuY29tXC9hcGlcL3YxXC9mcm9udGVuZFwvY3VzdG9tZXJcL3ZlcmlmeWxvZ2luIiwiaWF0IjoxNjcxNTUxNDgwLCJleHAiOjE2NzY3MzU0ODAsIm5iZiI6MTY3MTU1MTQ4MCwianRpIjoiWFN1VGpRcTdMOXVyd2xSdiIsInN1YiI6OCwicHJ2IjoiMWQwYTAyMGFjZjVjNGI2YzQ5Nzk4OWRmMWFiZjBmYmQ0ZThjOGQ2MyJ9.ILVaYHBNDbRRMEpOOoN13wr5svlW78fWKJ33jhF1kZo'
    // const token = 'eyJpdiI6ImNmcnl5S0ZCLzNvcithdGNjcWh4Nnc9PSIsInZhbHVlIjoiaUIwOXdRdHN0cGZyZUtvMVZMT1I4c1ZqMHdDd0FwL0RldVRjUWloV3ZrdmUwUWdkNjJET3VDMWg4MUk5WTYyYlRWS3NoZ3Fpd0p4dFhLRlhxYlRZbFNZVHc0Qjh5L0VkTXQ3RzgwRnFLMWFJL2ZUZ0Z3STNyNzVLTmJJK1VyVDcxQzJQNERGdlE3RXdadVdldnZJYkVnPT0iLCJtYWMiOiIxODQxNTUwNDA3Yjg5Mzk5ZDQwMGMxZGQ0N2I5MDFhZjg4NDVkYTJhODA2OTQ3ZmI4MWMwMWYwZDc5NzdkNjUzIiwidGFnIjoiIn0=';
    // const token = 'eyJpdiI6ImNmcnl5S0ZCLzNvcithdGNjcWh4Nnc9PSIsInZhbHVlIjoiaUIwOXdRdHN0cGZyZUtvMVZMT1I4c1ZqMHdDd0FwL0RldVRjUWloV3ZrdmUwUWdkNjJET3VDMWg4MUk5WTYyYlRWS3NoZ3Fpd0p4dFhLRlhxYlRZbFNZVHc0Qjh5L0VkTXQ3RzgwRnFLMWFJL2ZUZ0Z3STNyNzVLTmJJK1VyVDcxQzJQNERGdlE3RXdadVdldnZJYkVnPT0iLCJtYWMiOiIxODQxNTUwNDA3Yjg5Mzk5ZDQwMGMxZGQ0N2I5MDFhZjg4NDVkYTJhODA2OTQ3ZmI4MWMwMWYwZDc5NzdkNjUzIiwidGFnIjoiIn0=';
    const storeToken = 'eyJpdiI6IjFlSmZzd2d4TjUySWtleGxvL1RDRUE9PSIsInZhbHVlIjoiOHlMT1FhQTQ3K2tDL3lOWlFxbTZKNkVGbWlETmkyMHFzK1dHR2IzQzBnVE1PTVlYazlCbDQ3a1EweFhMTm42TEt5T1ZTSTZNaStkK3F3RU5CdlRhMmxDZm9uL29sUGZIZUdYcDhLS05QdTZoUFlITGhSbUlOSWhUOG0xZHRacWg1VGtwNVhzLzlFMlFwZUFLY2dSTkRRPT0iLCJtYWMiOiI5MmIxNjA1NTgzNWUzYjM4MTY4N2RjMDJlMjdkZDk3NGI5NmQyMzg5NmE0NTExYjJlMmI5ZTYyYjdkNjIwMmU3IiwidGFnIjoiIn0='
    // const storeToken = 'eyJpdiI6ImNmcnl5S0ZCLzNvcithdGNjcWh4Nnc9PSIsInZhbHVlIjoiaUIwOXdRdHN0cGZyZUtvMVZMT1I4c1ZqMHdDd0FwL0RldVRjUWloV3ZrdmUwUWdkNjJET3VDMWg4MUk5WTYyYlRWS3NoZ3Fpd0p4dFhLRlhxYlRZbFNZVHc0Qjh5L0VkTXQ3RzgwRnFLMWFJL2ZUZ0Z3STNyNzVLTmJJK1VyVDcxQzJQNERGdlE3RXdadVdldnZJYkVnPT0iLCJtYWMiOiIxODQxNTUwNDA3Yjg5Mzk5ZDQwMGMxZGQ0N2I5MDFhZjg4NDVkYTJhODA2OTQ3ZmI4MWMwMWYwZDc5NzdkNjUzIiwidGFnIjoiIn0== '
    // const token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOlwvXC9zdGFnaW5nLWFwaS5yZWRkZXhwb3J0YWwuY29tXC9hcGlcL3YxXC92ZXJpZnlDb2RlIiwiaWF0IjoxNjY0OTEyMTU5LCJleHAiOjE2NzAwOTYxNTksIm5iZiI6MTY2NDkxMjE1OSwianRpIjoiQ3JhM2dSQUJ0dUNiV1drQyIsInN1YiI6MTY0Nzk3NjE5MTQ4MzIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.hxX04haZrkebHOiTzQj3QJhllFV8lMxzRUzCEChV0y8';
    // const storeToken = localStorage.getItem("store_token");
    const shop_token =
      "4bff2e65-9860-47aa-af34-48d9bd6e8e97";
    if (token) {
      req.headers.common.Authorization = `Bearer ${token}`;
    }
    req.headers.common["X-Shop"] = storeToken;

    // if (storeToken) {
    // req.headers.common["X-Shop"] = storeToken;
    // req.headers.common["x-store"] = shop_token;
    // }

    return req;
  },
  ({ ...err }) => {
    console.log("err------", err);
    if (err.response.status === 401) {
      console.log("logout------");
    }
    return Promise.reject(err);
  }
);

// For POST requests
axios.interceptors.response.use(
  (res) => {
    console.log("response------>>>>", res);
    if (res.status === 201) {
      console.log("Posted Successfully");
    }
    return res;
  },
  ({ ...err }) => {
    console.log("err------", err);
    if (err.response.status === 401 || err.response.status === 500) {
      console.log("logout------");
    }
    return Promise.reject(err);
  }
);
ReactDOM.render(
  <Provider store={store}>
    <React.Fragment>
      <App />
    </React.Fragment>
  </Provider>,
  document.getElementById("root")
);

reportWebVitals();
