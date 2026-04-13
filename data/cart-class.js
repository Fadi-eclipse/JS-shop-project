class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;

    this.loadFromStorage();
  }

  loadFromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));

    if (!this.cartItems) {
      this.cartItems = [
        {
          productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
          quantity: 2,
          deliveryOptionsId: "1",
        },
        {
          productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
          quantity: 3,
          deliveryOptionsId: "2",
        },
      ];
    }
  }

  saveToStore() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  addToCart(productId) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });

    //const value = document.querySelector(`.js-quantity-selector-${productId}`);
    // Number(value.value)

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      let quantity = 1;
      this.cartItems.push({
        productId,
        quantity,
        deliveryOptionsId: "1",
      });
    }
    this.saveToStore();
  }

  removeFromCart(productId) {
    const newCart = [];

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
    this.cartItems = newCart;

    this.saveToStore();
  }

  updateCartQuantity() {
    let cartQuantity = 0;

    this.cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });
    this.saveToStore();

    document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
  }

  updateQuantity(productId, newQuantity) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });

    if (matchingItem) {
      if (newQuantity > 0 && newQuantity < 1000) {
        matchingItem.quantity = newQuantity;
      } else {
        alert("Invalid amount");
      }
    }
    this.saveToStore();
    return matchingItem.quantity;
  }

  updateDeliveryOption(productId, deliveryOptionsId) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
        matchingItem.deliveryOptionsId = deliveryOptionsId;
        this.saveToStore();
      } else {
        return;
      }
    });
  }
  async loadCartFetch() {
    const response = await fetch("https://supersimplebackend.dev/cart");
    const cart = await response.text();
    console.log(cart);
  }
}

export const cart = new Cart("cart-oop");
const businessCart = new Cart("cart-business");

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener("load", () => {
    console.log("load cart");
    fun();
  });
  xhr.open("GET", "https://supersimplebackend.dev/cart");
  xhr.send();
}
