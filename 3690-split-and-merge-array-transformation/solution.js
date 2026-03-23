// n <= 6, so BFS over reachable arrangements. One operation cuts out any subarray and re-inserts it (in order) at any
// gap. From a state, enumerate every subarray [L..R] and every insertion position among the remaining elements to get
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSplitMerge = function (nums1, nums2) {
  const n = nums1.length;
  const target = nums2.join(',');
  const start = nums1.join(',');
  if (start === target) return 0;
  const seen = new Set([start]);
  let frontier = [nums1];
  let dist = 0;
  while (frontier.length) {
    dist++;
    const next = [];
    for (const arr of frontier) {
      for (let L = 0; L < n; L++) {
        for (let R = L; R < n; R++) {
          const mid = arr.slice(L, R + 1);
          const rest = arr.slice(0, L).concat(arr.slice(R + 1));
          for (let pos = 0; pos <= rest.length; pos++) {
            if (pos === L) continue;
            const cand = rest.slice(0, pos).concat(mid, rest.slice(pos));
            const key = cand.join(',');
            if (key === target) return dist;
            if (!seen.has(key)) { seen.add(key); next.push(cand); }
          }
        }
      }
    }
    frontier = next;
  }
  return -1; // nums2 is a permutation of nums1, so always reachable
};
