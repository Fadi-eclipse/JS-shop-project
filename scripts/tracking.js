import { getProduct } from "../data/products.js";
import { loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart-class.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

const url = new URL(window.location.href);
const OID = url.searchParams.get("orderId");
const PID = url.searchParams.get("productId");
const dd = url.searchParams.get("deliveryDate");
const quantity = url.searchParams.get("quantity");
const OD = url.searchParams.get("orderDate");


async function rendertracking() {
  await loadProductsFetch();

  const orderProduct = getProduct(PID);
  console.log(orderProduct);

  const today = dayjs();
  let currentDate = today.toDate();
  let orderDate = new Date(OD);

  const deliveryDateString = `${dd}, ${orderDate.getFullYear()}`;
  let deliveryDate = new Date(deliveryDateString);

  const calculatePercentage =
    ((currentDate - orderDate) / (deliveryDate - orderDate)) * 100;

  let trackHTML = `<div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">Arriving on ${dd}</div>

        <div class="product-info">
          ${orderProduct.name}
        </div>

        <div class="product-info">Quantity: ${quantity}</div>

        <img
          class="product-image"
          src="${orderProduct.image}"
        />

        <div class="progress-labels-container">
          <div class="progress-label" style="${calculatePercentage <= 49 ? `color: green` : `color: black`}">Preparing</div>
          <div class="progress-label current-status" style="${calculatePercentage >= 50 && calculatePercentage <= 99 ? `color: green` : `color: black`}">Shipped</div>
          <div class="progress-label" style="${calculatePercentage >= 100 ? `color: green` : `color: black`}">Delivered</div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar" style="width:${calculatePercentage}%"></div>
        </div>
      </div>`;

  document.querySelector(".js-page").innerHTML = trackHTML;
  await cart.updateCartQuantity();
}
rendertracking();
