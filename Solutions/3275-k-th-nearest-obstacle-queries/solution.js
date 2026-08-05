// the heap exceeds size k drop its maximum; once it holds k elements the top is the
// k-th nearest. O(q log k)
/**
 * @param {number[][]} queries
 * @param {number} k
 * @return {number[]}
 */
var resultsArray = function (queries, k) {
  const heap = new Int32Array(k + 1); // 1-indexed max-heap, size <= k
  let size = 0;
  const up = (i) => { while (i > 1 && heap[i >> 1] < heap[i]) { const t = heap[i >> 1]; heap[i >> 1] = heap[i]; heap[i] = t; i >>= 1; } };
  const down = () => {
    let i = 1;
    for (;;) {
      let l = 2 * i, r = l + 1, big = i;
      if (l <= size && heap[l] > heap[big]) big = l;
      if (r <= size && heap[r] > heap[big]) big = r;
      if (big === i) break;
      const t = heap[big]; heap[big] = heap[i]; heap[i] = t; i = big;
    }
  };
  const res = new Array(queries.length);
  for (let q = 0; q < queries.length; q++) {
    const dist = Math.abs(queries[q][0]) + Math.abs(queries[q][1]);
    if (size < k) {
      heap[++size] = dist; up(size);
    } else if (dist < heap[1]) {
      heap[1] = dist; down();
    }
    res[q] = size === k ? heap[1] : -1;
  }
  return res;
};
