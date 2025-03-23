/**
 * @param {number[]} nums
 * @return {number}
 */
var sumImbalanceNumbers = function (nums) {
  const n = nums.length;
  const present = new Int8Array(n + 2);
  let total = 0;
  for (let i = 0; i < n; i++) {
    let R = 0;
    const used = [];
    for (let j = i; j < n; j++) {
      const v = nums[j];
      if (!present[v]) {
        present[v] = 1;
        used.push(v);
        if (!present[v + 1]) R += 1; // v is a run end
        if (v - 1 >= 1 && present[v - 1]) R -= 1; // v-1 no longer a run end
      }
      total += R - 1;
    }
    for (const v of used) present[v] = 0;
  }
  return total;
};
