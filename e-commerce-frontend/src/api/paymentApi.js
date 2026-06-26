import api from "./axios";

export const createPayment = (orderId, method) =>
  api.post(`/payment/${orderId}`, null, {
    params: { paymentMethod: method },
  });
