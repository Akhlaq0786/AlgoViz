import { describe, it, expect } from "@jest/globals";
import { bubbleSort } from "@/utils/algorithms/bubbleSort";
import { cycleSort } from "@/utils/algorithms/cycleSort";
import { heapSort } from "@/utils/algorithms/heapSort";
import { insertionSort } from "@/utils/algorithms/insertionSort";
import { mergeSortBottomUp } from "@/utils/algorithms/mergeSortBottomUp";
import { mergeSortTopDown } from "@/utils/algorithms/mergeSortTopDown";
import { quickSort } from "@/utils/algorithms/quickSort";
import { radixSort } from "@/utils/algorithms/radixSort";
import { selectionSort } from "@/utils/algorithms/selectionSort";
import { shellSort } from "@/utils/algorithms/shellSort";

const DETERMINISTIC_ALGORITHMS: Record<string, (arr: number[]) => { array: number[]; sorted?: boolean }[]> = {
  bubbleSort,
  cycleSort,
  heapSort,
  insertionSort,
  mergeSortBottomUp,
  mergeSortTopDown,
  quickSort,
  radixSort,
  selectionSort,
  shellSort,
};

describe("Sorting Algorithms Test Suite", () => {
  const testCases = [
    { name: "empty array", input: [] },
    { name: "single-element array", input: [42] },
    { name: "already sorted array", input: [1, 2, 3, 4, 5, 6] },
    { name: "reverse sorted array", input: [6, 5, 4, 3, 2, 1] },
    { name: "array with duplicates", input: [5, 2, 8, 2, 5, 1, 8] },
    { name: "all equal elements", input: [7, 7, 7, 7, 7] },
    { name: "negative numbers", input: [-10, 4, -2, 0, 15, -3] },
    { name: "mixed large and small numbers", input: [1000, -500, 23, 0, 9999, -1] },
  ];

  for (const [algoName, algoFn] of Object.entries(DETERMINISTIC_ALGORITHMS)) {
    describe(`${algoName}`, () => {
      for (const tc of testCases) {
        it(`correctly sorts ${tc.name}`, () => {
          const original = [...tc.input];
          const expected = [...tc.input].sort((a, b) => a - b);

          const steps = algoFn(tc.input);

          // Ensure original array was not mutated
          expect(tc.input).toEqual(original);

          // Ensure at least one step was returned
          expect(steps.length).toBeGreaterThan(0);

          // Ensure final step is sorted and matches expected
          const finalStep = steps[steps.length - 1];
          expect(finalStep.array).toEqual(expected);
          expect(finalStep.sorted).toBe(true);
        });
      }
    });
  }
});
