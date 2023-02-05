/**
 * @param {number[]} ages
 * @return {number}
 */
var numFriendRequests = function(ages) {
  const MAX = 120;
  const count = new Array(MAX + 1).fill(0);
  for (const a of ages) count[a]++;

  const prefix = new Array(MAX + 1).fill(0);
  for (let a = 1; a <= MAX; a++) prefix[a] = prefix[a - 1] + count[a];

  let total = 0;
  for (let a = 1; a <= MAX; a++) {
    const c = count[a];
    if (c === 0) continue;
    const low = Math.floor(0.5 * a + 7); // exclusive lower bound floor
    if (low >= a) continue; // window (low, a] empty
    const inWindow = prefix[a] - prefix[low]; // ages in (low, a]
    // 'a' itself is within the window; each x cannot request itself
    total += c * inWindow - c;
  }

  return total;
};
