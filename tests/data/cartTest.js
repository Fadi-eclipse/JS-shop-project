import { cart } from "../../data/cart-class.js";

describe("test suite: addToCart", () => {
  beforeEach(() => {
    spyOn(localStorage, "setItem");
  });

  it("adds a new product to the cart", () => {
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([]);
    });

    cart.loadFromStorage();

    cart.addToCart("bc2847e9-5323-403f-b7cf-57fde044a999");
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual(
      "bc2847e9-5323-403f-b7cf-57fde044a999",
    );
    expect(cart.cartItems[0].quantity).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });

  it("adds an existing product to the cart", () => {
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
          quantity: 1,
          deliveryOptionsId: "1",
        },
      ]);
    });

    cart.loadFromStorage();

    cart.addToCart("54e0eccd-8f36-462b-b68a-8182611d9add");
    expect(cart.cartItems.length).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(cart.cartItems[0].productId).toEqual(
      "54e0eccd-8f36-462b-b68a-8182611d9add",
    );

    expect(cart.cartItems[0].quantity).toEqual(2);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });
});

describe("test suite: removeFromCart", () => {
  beforeEach(() => {
    spyOn(localStorage, "setItem");
  });

  it("remove a productId that is in the cart", () => {
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });

    cart.loadFromStorage();

    cart.removeFromCart("54e0eccd-8f36-462b-b68a-8182611d9add");

    expect(cart.cartItems.length).toEqual(0);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });

  it("remove a productId that is not in the cart", () => {
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });

    cart.loadFromStorage();

    cart.removeFromCart("bc2847e9-5323-403f-b7thjhtregwefa");

    expect(cart.cartItems.length).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });
});

describe("test suite: updateDeliveryOption", () => {
  beforeEach(() => {
    spyOn(localStorage, "setItem");

    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });

    cart.loadFromStorage();
  });

  it("updates the delivery option for a product in the cart", () => {
    cart.updateDeliveryOption("54e0eccd-8f36-462b-b68a-8182611d9grfvcrfs", "2");

    expect(cart.cartItems.length).toEqual(1);

    expect(localStorage.setItem).not.toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });
  it("updates the delivery option for a product NOT in the cart", () => {
    cart.updateDeliveryOption("54e0eccd-8f36-462b-b68a-8182611d9add", "2");

    expect(cart.cartItems.length).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify(cart.cartItems),
    );
  });
});
