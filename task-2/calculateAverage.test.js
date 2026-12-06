import { calculateAverage } from "./calculateAverage.js";
import { describe, it, expect } from "vitest";


import { describe, it, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

describe("calculateAverage", () => {
  it("should return the average of an array of numbers", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  it("should return the number itself for an array with one number", () => {
    expect(calculateAverage([5])).toBe(5);
  });

  it("should return null for an empty array", () => {
    expect(calculateAverage([])).toBe(null);
  });

  it("should return null when the input is not an array", () => {
    expect(calculateAverage("123")).toBe(null);
    expect(calculateAverage(null)).toBe(null);
  });

  it("should return null when the array contains a non-number value", () => {
    expect(calculateAverage([1, 2, "3"])).toBe(null);
  });

  it("should return null when input is not an array", () => {
    expect(calculateAverage("123")).toBe(null);
    expect(calculateAverage(null)).toBe(null);
    expect(calculateAverage(123)).toBe(null);
    expect(calculateAverage(undefined)).toBe(null);
  });

	it("should return null when array is empty", () => {
			expect(calculateAverage([])).toBe(null);
	});

	it("should return null when array contains non-number values", () => {
		expect(calculateAverage([1, 2, "3"])).toBe(null);
		expect(calculateAverage([1, null, 3])).toBe(null);
		expect(calculateAverage([1, undefined, 3])).toBe(null);
		expect(calculateAverage([1, true, 3])).toBe(null);
	});
});

