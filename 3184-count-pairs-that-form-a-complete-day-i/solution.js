// A pair sums to a multiple of 24 iff their residues mod 24 are complementary
/**
 * @param {number[]} hours
 * @return {number}
 */
var countCompleteDayPairs = function (hours) {
  const cnt = new Array(24).fill(0);
  let ans = 0;
  for (const h of hours) {
    const r = h % 24;
    ans += cnt[(24 - r) % 24];
    cnt[r]++;
  }
  return ans;
};
