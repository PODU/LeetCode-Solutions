// sorting into a target permutation with swaps takes n - (number of cycles) swaps, where the permutation
/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
  const n = nums.length;
  const digitSum = (x) => { let s = 0; while (x > 0) { s += x % 10; x = Math.floor(x / 10); } return s; };
  const ds = nums.map(digitSum);
  // target order of original indices
  const order = [...Array(n).keys()].sort((a, b) => ds[a] - ds[b] || nums[a] - nums[b]);
  // target[pos] = original index that belongs at sorted position pos
  const visited = new Uint8Array(n);
  let cycles = 0;
  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    cycles++;
    let j = i;
    while (!visited[j]) { visited[j] = 1; j = order[j]; }
  }
  return n - cycles;
};
