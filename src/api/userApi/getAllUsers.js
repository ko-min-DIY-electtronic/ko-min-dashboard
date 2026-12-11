import axiosInstance from "../../axios";

const getAllUsers = async ({ page, limit } = {}) => {
  try {
    const params = new URLSearchParams();
    if (page !== undefined && page !== null) params.append("page", page);
    if (limit !== undefined && limit !== null) params.append("limit", limit);
    const query = params.toString();
    const response = await axiosInstance.get(
      `/user-profile${query ? `?${query}` : ""}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export default getAllUsers;
