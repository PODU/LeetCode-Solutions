// answer[i] = sum of the k largest nums2[j] over indices j with nums1[j] < nums1[i]. Sort indices by
// nums1; process groups of equal nums1 together (strictly-less requirement). Keep a min-heap of the k
// largest nums2 seen so far and their running sum: answer for a group is the current sum, then insert
// that group's nums2. O(n log k)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
var findMaxSum = function (nums1, nums2, k) {
  const n = nums1.length;
  const idx = [...Array(n).keys()].sort((a, b) => nums1[a] - nums1[b]);
  const ans = new Array(n).fill(0);
  const heap = [];
  let sum = 0;
  const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (heap[p] <= heap[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const down = (i) => { const m = heap.length; for (;;) { let s = i, l = 2 * i + 1, r = 2 * i + 2; if (l < m && heap[l] < heap[s]) s = l; if (r < m && heap[r] < heap[s]) s = r; if (s === i) break; [heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } };
  const push = (v) => {
    if (heap.length < k) { heap.push(v); sum += v; up(heap.length - 1); }
    else if (v > heap[0]) { sum += v - heap[0]; heap[0] = v; down(0); }
  };
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && nums1[idx[j]] === nums1[idx[i]]) j++;
    for (let t = i; t < j; t++) ans[idx[t]] = sum; // strictly-less pool = current heap
    for (let t = i; t < j; t++) push(nums2[idx[t]]); // add this group afterwards
    i = j;
  }
  return ans;
};
