import { addToCart, cart } from "../../data/cart.js";


describe('test suite: addToCart', () => {

  it('adds a new product to the cart', () => {
      addToCart('bc2847e9-5323-403f-b7cf-57fde044a999');
      expect(cart.length).toEqual(1);
  });
});