// Write your code here
// Use generateBigArray to create a big array numbers.
// Example: generateBigArray(1000000) will create an array of 1 million numbers.
import generateBigArray from "./bigArray.js";

const target = 123456789;

const sizes = [1_000, 100_000, 10_000_000];

function binary_search(array, target) {
    let left = 0;
    let right = array.length - 1;

    while (left <= right) {
      let middle = left + Math.floor((right - left) / 2);

			if (array[middle] === target) {
				return middle;
			} else if (array[middle] < target) {
        left = middle + 1;
    	} else {
        right = middle - 1;
    	}
		}

		return -1;
}

function linear_search(array, target) {
	for (let i = 0;  i < array.length; i++) {
		if (array[i] === target) {
			return i;
		}
	return -1;
	}
}


for (const size of sizes) {
  const array = generateBigArray(size);

  console.log(`\nArray size: ${size}`);

  console.time("Linear search");
  const linearResult = linear_search(array, target);
  console.timeEnd("Linear search");

  console.time("Binary search");
  const binaryResult = binary_search(array, target);
  console.timeEnd("Binary search");

  console.log("Linear result:", linearResult);
  console.log("Binary result:", binaryResult);
}