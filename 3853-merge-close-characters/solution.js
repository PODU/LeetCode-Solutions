// n <= 100: simulate; each round find the pair (smallest left, then right)
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var mergeCharacters = function (s, k) {
  let arr = s.split('');
  for (;;) {
    let bi = -1, bj = -1;
    outer:
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length && j - i <= k; j++) {
        if (arr[i] === arr[j]) { bi = i; bj = j; break outer; }
      }
    }
    if (bi === -1) break;
    arr.splice(bj, 1);
  }
  return arr.join('');
};
