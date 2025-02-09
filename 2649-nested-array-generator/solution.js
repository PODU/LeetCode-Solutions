// recursive generator, no flatten copy. O(total elements) time, O(depth) stack
/**
 * @param {Array} arr
 * @return {Generator}
 */
var inorderTraversal = function* (arr) {
  if (Array.isArray(arr)) {
    for (const el of arr) yield* inorderTraversal(el);
  } else {
    yield arr;
  }
};
