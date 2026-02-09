import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

export const placeOrder = async (orderData) => {
  return await axios.post(API_URL, orderData);
};
