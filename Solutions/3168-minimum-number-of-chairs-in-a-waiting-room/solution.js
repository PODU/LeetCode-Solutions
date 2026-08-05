// track occupancy: 'E' adds a person, 'L' frees one; the answer is the peak. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minimumChairs = function (s) {
  let cur = 0, mx = 0;
  for (const c of s) { if (c === 'E') cur++; else cur--; if (cur > mx) mx = cur; }
  return mx;
};
