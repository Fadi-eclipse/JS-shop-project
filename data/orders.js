export const orders = JSON.parse(localStorage.getItem("orders")) || [];
export const ordersDeliveryDate =
  JSON.parse(localStorage.getItem("ordersD")) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}
export function addDate(date) {
  ordersDeliveryDate.unshift(date);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("ordersD", JSON.stringify(ordersDeliveryDate));
}
