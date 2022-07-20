/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
var maxNumber = function(nums1, nums2, k) {
  const m = nums1.length;
  const n = nums2.length;

  const maxSubsequence = (arr, len) => {
    const stack = [];
    let drop = arr.length - len; // how many we may still discard
    for (let i = 0; i < arr.length; i++) {
      while (drop > 0 && stack.length > 0 && stack[stack.length - 1] < arr[i]) {
        stack.pop();
        drop--;
      }
      stack.push(arr[i]);
    }
    stack.length = len;
    return stack;
  };

  // true if suffix a[i..] is lexicographically greater than b[j..]
  const greater = (a, i, b, j) => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    return j === b.length || (i < a.length && a[i] > b[j]);
  };

  const merge = (a, b) => {
    const result = new Array(a.length + b.length);
    let i = 0;
    let j = 0;
    for (let r = 0; r < result.length; r++) {
      if (greater(a, i, b, j)) {
        result[r] = a[i++];
      } else {
        result[r] = b[j++];
      }
    }
    return result;
  };

  const greaterArray = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  };

  let best = [];
  const start = Math.max(0, k - n);
  const end = Math.min(k, m);
  for (let i = start; i <= end; i++) {
    const candidate = merge(maxSubsequence(nums1, i), maxSubsequence(nums2, k - i));
    if (best.length === 0 || greaterArray(candidate, best)) {
      best = candidate;
    }
  }

  return best;
};
