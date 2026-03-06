import { formatCurrency } from "../../scripts/utils/money.js";

describe("test suite: formatCurrency", () => {
  it("conversts cents into dollars", () => {
    expect(formatCurrency(2095)).toEqual("20.95");
  });

  it("it works with zero", () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });

  it("it rounds to the nearest number", () => {
    expect(formatCurrency(2000.5)).toEqual("20.01");
  });
  it("doesnt accept negatives", () => {
    expect(formatCurrency(-2000)).toEqual("invalid");
  });
  it("it rounds down to the nearest number", () => {
    expect(formatCurrency(2000.4)).toEqual("20.00");
  });
});
