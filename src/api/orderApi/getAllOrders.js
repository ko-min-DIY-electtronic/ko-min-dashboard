import axios from "../../axios";

const getAllOrders = async (
  startDate,
  endDate,
  status,
  paymentMethod,
  page,
  limit,
  buyerType
) => {
  try {
    let url = `order`;
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (status) params.append("status", status);
    if (buyerType) params.append("buyerType", buyerType);
    if (paymentMethod) params.append("paymentMethod", paymentMethod);
    if (page !== undefined && page !== null) params.append("page", page);
    if (limit !== undefined && limit !== null) params.append("limit", limit);

    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
    return error.response.data;
  }
};

export default getAllOrders;
