import { cart } from "../data/cart-class.js";
import { loadProducts, products } from "../data/products.js";

loadProducts(renderProductsGrid);

document.querySelector(".js-search-button").addEventListener("click", () => {
  const search = document.querySelector(".js-search-bar").value;
  window.location.href = `amazon.html?search=${search}`;
});

document
  .querySelector(".js-search-bar")
  .addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const search = document.querySelector(".js-search-bar").value;
      window.location.href = `amazon.html?search=${search}`;
    }
  });

const url = new URL(window.location.href);
const searching = url.searchParams.get("search") || "";

function renderProductsGrid() {
  let productsHTML = "";
  let timeoutid;

  const productsToShow = searching
    ? products.filter((product) =>
        product.name.toLowerCase().includes(searching.toLowerCase()),
      )
    : products;

  productsToShow.forEach((product) => {
    productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container test-quantity-container">
            <select value="1" class="js-quantity-selector-${product.id}">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          ${product.extraInfoHTML()}



          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>`;
  });

  document.querySelector(".js-products-grid").innerHTML = productsHTML;

  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const { productId } = button.dataset;

      cart.addToCart(productId);

      cart.updateCartQuantity();

      document
        .querySelector(`.js-added-${productId}`)
        .classList.add("opacity-added");

      timeoutid = setTimeout(() => {
        document
          .querySelector(`.js-added-${productId}`)
          .classList.remove("opacity-added");
      }, 2000);
    });
    clearTimeout(timeoutid);
  });

  cart.updateCartQuantity();
}
