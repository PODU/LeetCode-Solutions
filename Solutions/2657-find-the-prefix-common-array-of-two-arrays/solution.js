// track seen-in-A / seen-in-B; running common count. O(n) time
/**
 * @param {number[]} A
 * @param {number[]} B
 * @return {number[]}
 */
var findThePrefixCommonArray = function (A, B) {
  const n = A.length;
  const seenA = new Array(n + 1).fill(false);
  const seenB = new Array(n + 1).fill(false);
  const res = [];
  let c = 0;
  for (let i = 0; i < n; i++) {
    seenA[A[i]] = true;
    seenB[B[i]] = true;
    if (A[i] === B[i]) c++;
    else {
      if (seenB[A[i]]) c++;
      if (seenA[B[i]]) c++;
    }
    res.push(c);
  }
  return res;
};
