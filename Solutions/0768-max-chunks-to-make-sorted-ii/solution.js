/**
 * @param {number[]} arr
 * @return {number}
 */
var maxChunksToSorted = function(arr) {
  const stack = []; // each element = max of a chunk

  for (const num of arr) {
    if (stack.length === 0 || num >= stack[stack.length - 1]) {
      stack.push(num);
    } else {
      let mergedMax = stack.pop();
      while (stack.length > 0 && stack[stack.length - 1] > num) {
        stack.pop();
      }
      stack.push(mergedMax);
    }
  }

  return stack.length;
};
