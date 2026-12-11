import axios from "../../axios";

const getAllDeliverZone = async ({ page, limit } = {}) => {
  try {
    const params = new URLSearchParams();
    if (page !== undefined && page !== null) params.append("page", page);
    if (limit !== undefined && limit !== null) params.append("limit", limit);
    const query = params.toString();
    const response = await axios.get(`delivery${query ? `?${query}` : ""}`);

    return response.data;
  } catch (error) {
    // console.log(error);
    return error.response?.data || { status: "error", message: error.message };
  }
};

export default getAllDeliverZone;
