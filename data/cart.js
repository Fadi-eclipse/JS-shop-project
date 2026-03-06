export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));

  if (!cart) {
    cart = [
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

function saveToStore() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  //  const value = document.querySelector(`.js-quantity-selector-${productId}`);
  // Number(value.value)

  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    let quantity = 1;
    cart.push({
      productId,
      quantity,
      deliveryOptionsId: "1",
    });
  }
  saveToStore();
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });
  cart = newCart;

  saveToStore();
}

export function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  saveToStore();

  document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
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
  saveToStore();
  return matchingItem.quantity;
}

export function updateDeliveryOption(productId, deliveryOptionsId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
      matchingItem.deliveryOptionsId = deliveryOptionsId;
      saveToStore();
    } else {
      return;
    }
  });
}
