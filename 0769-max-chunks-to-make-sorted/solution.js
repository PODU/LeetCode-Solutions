/**
 * @param {number[]} arr
 * @return {number}
 */
var maxChunksToSorted = function(arr) {
  let chunks = 0;
  let prefixMax = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > prefixMax) prefixMax = arr[i];
    if (prefixMax === i) chunks++;
  }

  return chunks;
};
