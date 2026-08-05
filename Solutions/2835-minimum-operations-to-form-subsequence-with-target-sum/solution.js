// count powers by exponent. Sweep bits low->high, carrying pairs up. For each set
// (each level split = 1 op). Impossible if total < target. O(32^2)
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minOperations = function (nums, target) {
  const cnt = new Array(40).fill(0);
  let total = 0;
  for (const x of nums) { cnt[Math.round(Math.log2(x))]++; total += x; }
  if (total < target) return -1;
  let ops = 0;
  for (let i = 0; i < 32; i++) {
    if (Math.floor(target / 2 ** i) % 2 === 1) {
      if (cnt[i] > 0) cnt[i]--;
      else {
        let j = i + 1;
        while (j < 40 && cnt[j] === 0) j++;
        if (j >= 40) return -1;
        while (j > i) { cnt[j]--; cnt[j - 1] += 2; ops++; j--; }
        cnt[i]--;
      }
    }
    if (i + 1 < 40) cnt[i + 1] += Math.floor(cnt[i] / 2);
  }
  return ops;
};
