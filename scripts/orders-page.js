import { orders } from "../data/orders.js";
import { formatCurrency } from "./utils/money.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { ordersDeliveryDate } from "../../data/orders.js";
import { cart } from "../../data/cart-class.js";

console.log(orders);

console.log(ordersDeliveryDate);

async function renderOrders() {
  await loadProductsFetch();

  let i = 0;
  let j = -1;

  let ordersHTML = "";

  orders.forEach((order) => {
    ordersHTML += `<div class="order-container">
            <div class="order-header">
              <div class="order-header-left-section">
                <div class="order-date">
                  <div class="order-header-label">Order Placed: <br>${order.orderTime}</div>
                  <div></div>
                </div>
                <div class="order-total">
                  <div class="order-header-label">Total:</div>
                  <div>$${formatCurrency(order.totalCostCents)}</div>
                </div>
              </div>

              <div class="order-header-right-section">
                <div class="order-header-label">Order ID:</div>
                <div>${order.id}</div>
              </div>
            </div>

            <div class="order-details-grid">`;
    i = 0;
    j += 1;

    order.products.forEach((product) => {
      const { productId } = product;
      const orderProduct = getProduct(productId);
      ordersHTML += `
              <div class="product-image-container">
                <img src="${orderProduct.image}" />
              </div>

              <div class="product-details">
                <div class="product-name">
                  ${orderProduct.name}
                </div>
                <div class="product-delivery-date">Arriving on: ${ordersDeliveryDate[j][i]}</div>
                <div class="product-quantity">Quantity: ${product.quantity}</div>
                <div class="product-quantity">Price: $${formatCurrency(orderProduct.priceCents)}</div>
                <button class="buy-again-button button-primary">
                  <img class="buy-again-icon" src="images/icons/buy-again.png" />
                  <span class="buy-again-message js-buy" data-product-id="${productId}">Buy it again</span>
                </button>
              </div>

              <div class="product-actions">
                <a href="tracking.html?orderId=${order.id}&productId=${productId}&deliveryDate=${ordersDeliveryDate[j][i]}&quantity=${product.quantity}&orderDate=${order.orderTime}">
                  <button class="track-package-button button-secondary">
                    Track package
                  </button>
                </a>
              </div>`;
      i += 1;
    });

    ordersHTML += `
            </div>
          </div>`;
  });

  document.querySelector(".js-orders").innerHTML = ordersHTML;
  document.querySelectorAll(".js-buy").forEach((button) => {
    button.addEventListener("click", () => {
      const { productId } = button.dataset;

      cart.addToCart(productId);

      cart.updateCartQuantity();
    });
  });
  await cart.updateCartQuantity();
}

renderOrders();
