import {
  products,
  Product,
  Clothing,
  Appliance,
  loadProductsFetch,
} from "../../data/products.js";

describe("test suite: Product Class", () => {
  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });
  it("checks if the product is the right type", () => {
    expect(products[0] instanceof Product).toEqual(true);
    expect(products[0].getStarsUrl()).toContain("45");
    expect(products[0].getPrice()).toContain("10.90");
  });
});

describe("test suite: Clothing Class", () => {
  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });
  it("checks if the product is the right type", () => {
    expect(products[2] instanceof Clothing).toEqual(true);
    const html = products[2].extraInfoHTML();
    expect(html).toContain(`Size chart`);

    expect(products[2].getStarsUrl()).toContain("45");
    expect(products[2].getPrice()).toContain("7.99");
  });
});

// test for appliance class
/*
describe("test suite: Appliances Class", () => {
  it("checks if the product is the right type", () => {
    expect(products[3] instanceof Appliance).toEqual(true);
    const html = products[3].extraInfoHTML();
    expect(html).toContain(`Instructions`);
    expect(products[3].getStarsUrl()).toContain("50");
    expect(products[3].getPrice()).toContain("18.99");
  });
});
*/
