import {
  cart,
  removeFromCart,
  updateQuantity,
  updateDeliveryOption,
} from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {
  deliveryOptions,
  getDeliveryOption,
  calculateDeliveryDate,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";

export function renderOrderSummary() {
  let cartSummaryHTML = "";

  cart.forEach((cartItem) => {
    const { productId } = cartItem;

    const matchingProduct = getProduct(productId);

    const deliveryOptionsId = cartItem.deliveryOptionsId;

    let selectedDeliveryOption = getDeliveryOption(deliveryOptionsId);

    let dateString = calculateDeliveryDate(selectedDeliveryOption);

    cartSummaryHTML += `<div class="cart-item-container 
    js-cart-item-container
    js-cart-item-container-${matchingProduct.id}">
                <div class="delivery-date">
                  Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                  <img class="product-image"
                    src="${matchingProduct.image}">

                  <div class="cart-item-details">
                    <div class="product-name js-product-name-${matchingProduct.id}">
                      ${matchingProduct.name}
                    </div>
                    <div class="product-price js-product-price-${matchingProduct.id}">
                      $${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                      <span class="js-ql">
                        Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                      </span>
                      <span class="update-quantity-link link-primary js-update-link "  data-product-id="${matchingProduct.id}">
                        Update
                      </span>
                      <input class="quantity-input">
                      <span class="save-quantity-link link-primary"  data-product-id="${matchingProduct.id}">Save</span>

                      <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                        Delete
                      </span>
                    </div>
                  </div>

                  <div class="delivery-options">
                    <div class="delivery-options-title">
                      Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                  </div>
                </div>
              </div>`;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";
    deliveryOptions.forEach((deliveryOptions) => {
      const dateString = calculateDeliveryDate(deliveryOptions);
      const priceString =
        deliveryOptions.priceCents === 0
          ? "FREE"
          : `${formatCurrency(deliveryOptions.priceCents)} - `;

      const isChecked = deliveryOptions.id === cartItem.deliveryOptionsId;

      html += `<div class="delivery-option js-delivery-option" data-product-id="${matchingProduct.id}" data-delivery-options-id="${deliveryOptions.id}">
                      <input type="radio"
                      ${isChecked ? "checked" : ""}
                        class="delivery-option-input js-delivery-option-input-${matchingProduct.id}-${deliveryOptions.id}"
                        name="delivery-option-${matchingProduct.id}">
                      <div>
                        <div class="delivery-option-date">
                          ${dateString}
                        </div>
                        <div class="delivery-option-price">
                          $${priceString} Shipping
                        </div>
                      </div>
                    </div>`;
    });
    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const { productId } = link.dataset;

      removeFromCart(productId);
      renderOrderSummary();
      renderCheckoutHeader();
    });
  });

  document.querySelectorAll(".js-update-link").forEach((link) => {
    link.addEventListener("click", () => {
      const { productId } = link.dataset;

      document
        .querySelector(`.js-cart-item-container-${productId}`)
        .classList.add("is-editing-quantity");
    });
  });

  document.querySelectorAll(".save-quantity-link").forEach((link) => {
    link.addEventListener("click", () => {
      const { productId } = link.dataset;

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`,
      );

      container.classList.remove("is-editing-quantity");

      const input = container.querySelector(".quantity-input");
      const inputValue = Number(input.value);

      const updatedQuantity = updateQuantity(productId, inputValue);

      renderCheckoutHeader();
      renderOrderSummary();
    });
  });

  document.querySelectorAll(".quantity-input").forEach((input) => {
    input.addEventListener("keydown", handleCostKeyDown);
  });

  function handleCostKeyDown(event) {
    if (event.key === "Enter") {
      const container = event.target.closest(".cart-item-container");
      const { productId } = container.querySelector(
        ".save-quantity-link",
      ).dataset;

      container.classList.remove("is-editing-quantity");

      const input = container.querySelector(".quantity-input");
      const inputValue = Number(input.value);

      const updatedQuantity = updateQuantity(productId, inputValue);

      renderCheckoutHeader();
      renderOrderSummary();
    }
  }

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionsId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionsId);
      renderOrderSummary();
      renderPaymentSummary(); // Ensure payment summary is updated
    });
  });
}
