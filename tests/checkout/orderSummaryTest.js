import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import { cart } from "../../data/cart-class.js";
import { deliveryOptions } from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "../../scripts/checkout/paymentSummary.js";
import { loadProductsFetch } from "../../data/products.js";

describe("test suite: renderOrderSummary", () => {
  afterEach(() => {
    document.querySelector(".js-test-container").innerHTML = "";
  });
  const productId1 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";
  const productId2 = "54e0eccd-8f36-462b-b68a-8182611d9add";

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });

  beforeEach(() => {
    spyOn(localStorage, "setItem");
    document.querySelector(".js-test-container").innerHTML = `
    <div class="js-order-summary "></div>
    <div class="js-payment-summary"></div>
    <a class="return-to-home-link"></a>
    `;

    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionsId: "1",
        },
        {
          productId: productId2,
          quantity: 3,
          deliveryOptionsId: "2",
        },
      ]);
    });

    cart.loadFromStorage();

    renderOrderSummary();
    renderPaymentSummary();
  });

  it("displays the cart", () => {
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2,
    );

    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText,
    ).toContain("Quantity: 2");
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 3");
  });

  it("removes a product", () => {
    document.querySelector(`.js-delete-link-${productId1}`).click();

    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1,
    );

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`),
    ).toEqual(null);

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`),
    ).not.toEqual(null);

    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(productId2);
  });

  it("displays product name", () => {
    expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText,
    ).toContain("Toaster");
    expect(
      document.querySelector(`.js-product-price-${productId2}`).innerText,
    ).toContain("$");
  });

  it("updates delivery options", () => {
    const deliveryOptionsId1 = "1";
    const deliveryOptionsId2 = "2";
    const deliveryOptionsId3 = "3";

    document
      .querySelector(
        `.js-delivery-option-input-${productId1}-${deliveryOptionsId3}`,
      )
      .click();
    document
      .querySelector(
        `.js-delivery-option-input-${productId2}-${deliveryOptionsId1}`,
      )
      .click();

    expect(
      document.querySelector(
        `.js-delivery-option-input-${productId1}-${deliveryOptionsId3}`,
      ).checked,
    ).toEqual(true);
    expect(
      document.querySelector(
        `.js-delivery-option-input-${productId1}-${deliveryOptionsId2}`,
      ).checked,
    ).toEqual(false);
    expect(
      document.querySelector(
        `.js-delivery-option-input-${productId2}-${deliveryOptionsId2}`,
      ).checked,
    ).toEqual(false);

    expect(cart.cartItems.length).toEqual(2);

    expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText,
    ).toContain("Toaster");

    expect(cart.cartItems[0].deliveryOptionsId).toEqual(deliveryOptionsId3);

    expect(document.querySelector(`.js-shipping-price`).innerText).toEqual(
      "$9.99",
    );
    expect(document.querySelector(`.js-total-price`).innerText).toEqual(
      "$119.75",
    );
  });
});
