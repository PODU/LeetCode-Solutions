// parity per bulb; output odd-toggled sorted. O(n + 100)
/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function (bulbs) {
  const on = new Uint8Array(101);
  for (const b of bulbs) on[b] ^= 1;
  const out = [];
  for (let i = 1; i <= 100; i++) if (on[i]) out.push(i);
  return out;
};
