import axios from "../../axios";

const getAllProducts = async (category, page, limit) => {
  try {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (page !== undefined && page !== null) params.append("page", page);
    if (limit !== undefined && limit !== null) params.append("limit", limit);
    const query = params.toString();
    const response = await axios.get(
      `stocks/categories${query ? `?${query}` : ""}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    return error.response?.data || { success: false, message: error.message };
  }
};

export default getAllProducts;
