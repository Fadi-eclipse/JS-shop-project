import { cart } from "../../data/cart.js";
import { renderPaymentSummary } from "./paymentSummary.js";

export function renderCheckoutHeader() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector(".return-to-home-link").innerHTML = cartQuantity;
  renderPaymentSummary();
}
