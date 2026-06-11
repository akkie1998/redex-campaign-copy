import axios from "axios";
import { REACT_APP_API_URL } from "../config";
import { API } from "../pages/utils/constants/APIConstants";

export function executePost(payload, baseUrl) {
  console.log("payload--->>>", payload);
  const url = payload.method;
  return axios.post(`${REACT_APP_API_URL}${url}`, payload.body);
}

export function executeGet(payload, baseUrl) {
    console.log("payload--->>>", payload);
    const url = payload.method;
    return axios.get(`${REACT_APP_API_URL}${url}`);
  }
