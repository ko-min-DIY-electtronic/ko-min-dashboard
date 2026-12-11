import axios from "../../axios";

const getAllProducts = async ({ page, limit } = {}) => {
  try {
    const params = new URLSearchParams();
    if (page !== undefined && page !== null) params.append("page", page);
    if (limit !== undefined && limit !== null) params.append("limit", limit);
    const query = params.toString();
    const response = await axios.get(`/stocks${query ? `?${query}` : ""}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return error.response?.data || { success: false, message: error.message };
  }
};

export default getAllProducts;
