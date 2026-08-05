/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
// walk the base-10 prefix trie
var findKthNumber = function(n, k) {
  // count nodes in [1, n] whose base-10 representation is prefixed by `prefix`
  const countSteps = function(prefix) {
    let steps = 0;
    let first = prefix; // smallest number at the current level
    let last = prefix; // largest number at the current level
    while (first <= n) {
      steps += Math.min(last, n) - first + 1;
      first *= 10;
      last = last * 10 + 9;
    }
    return steps;
  };

  let curr = 1;
  k--; // account for landing on prefix "1" first
  while (k > 0) {
    const steps = countSteps(curr);
    if (steps <= k) {
      curr += 1;
      k -= steps;
    } else {
      // answer is inside this subtree: descend to the first child
      curr *= 10;
      k -= 1;
    }
  }
  return curr;
};
