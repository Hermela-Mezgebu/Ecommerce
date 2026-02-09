import axios from "axios";

export const deleteProduct = (id) => {
  return axios.delete(`http://localhost:5000/api/products/${id}`);
};
