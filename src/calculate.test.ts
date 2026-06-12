import Decimal from "decimal.js";
import { calculate } from "./calculate";

describe("calculate", () => {
  it("returns 42", () => {
    const result = calculate();
    expect(result).toBeInstanceOf(Decimal);
    expect(result.equals(42)).toBe(true);
  });
});
