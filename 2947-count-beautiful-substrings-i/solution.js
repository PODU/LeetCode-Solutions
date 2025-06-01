// brute-force all substrings tracking vowel/consonant counts. O(n^2)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var beautifulSubstrings = function (s, k) {
  const isV = (c) => 'aeiou'.includes(c);
  const n = s.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    let v = 0, c = 0;
    for (let j = i; j < n; j++) {
      if (isV(s[j])) v++; else c++;
      if (v === c && (v * c) % k === 0) count++;
    }
  }
  return count;
};
