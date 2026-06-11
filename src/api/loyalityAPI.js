import { executePost, executeGet } from "./index"

export const requestOrderHistory = (payload) => {
  console.log("requestOrderHistory---------", payload);
  // return {data : "abcccc"}
  return executeGet(payload)
};
