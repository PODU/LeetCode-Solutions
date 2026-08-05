// max-heap and lazily discard stale tops (whose stored count no longer matches
// the current count). Record the current max. O(n log n)
/**
 * @param {number[]} nums
 * @param {number[]} freq
 * @return {number[]}
 */
var mostFrequentIDs = function (nums, freq) {
  const cnt = new Map();
  const heap = []; // entries [count, id], max-heap by count
  const push = (v) => { heap.push(v); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] >= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (; ;) { let a = 2 * i + 1, b = a + 1, s = i; if (a < heap.length && heap[a][0] > heap[s][0]) s = a; if (b < heap.length && heap[b][0] > heap[s][0]) s = b; if (s === i) break;[heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } } return t; };
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    const id = nums[i];
    cnt.set(id, (cnt.get(id) || 0) + freq[i]);
    push([cnt.get(id), id]);
    while (heap.length && cnt.get(heap[0][1]) !== heap[0][0]) pop();
    res.push(heap.length ? heap[0][0] : 0);
  }
  return res;
};
