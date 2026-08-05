/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var medianSlidingWindow = function (nums, k) {
  var small = []; // max-heap (lower half)
  var large = []; // min-heap (upper half)
  var delayed = new Map();
  var smallSize = 0;
  var largeSize = 0;

  function better(a, b, isMax) {
    return isMax ? a > b : a < b;
  }

  function pushHeap(heap, val, isMax) {
    heap.push(val);
    var i = heap.length - 1;
    while (i > 0) {
      var p = (i - 1) >> 1;
      if (better(heap[i], heap[p], isMax)) {
        var t = heap[i];
        heap[i] = heap[p];
        heap[p] = t;
        i = p;
      } else break;
    }
  }

  function popHeap(heap, isMax) {
    var last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      var i = 0;
      var m = heap.length;
      while (true) {
        var l = 2 * i + 1;
        var r = 2 * i + 2;
        var best = i;
        if (l < m && better(heap[l], heap[best], isMax)) best = l;
        if (r < m && better(heap[r], heap[best], isMax)) best = r;
        if (best === i) break;
        var t = heap[i];
        heap[i] = heap[best];
        heap[best] = t;
        i = best;
      }
    }
  }

  function prune(heap, isMax) {
    while (heap.length) {
      var top = heap[0];
      var c = delayed.get(top);
      if (c) {
        if (c === 1) delayed.delete(top);
        else delayed.set(top, c - 1);
        popHeap(heap, isMax);
      } else break;
    }
  }

  function balance() {
    if (smallSize > largeSize + 1) {
      pushHeap(large, small[0], false);
      popHeap(small, true);
      smallSize--;
      largeSize++;
      prune(small, true);
    } else if (smallSize < largeSize) {
      pushHeap(small, large[0], true);
      popHeap(large, false);
      smallSize++;
      largeSize--;
      prune(large, false);
    }
  }

  function insert(num) {
    if (small.length === 0 || num <= small[0]) {
      pushHeap(small, num, true);
      smallSize++;
    } else {
      pushHeap(large, num, false);
      largeSize++;
    }
    balance();
  }

  function erase(num) {
    delayed.set(num, (delayed.get(num) || 0) + 1);
    if (num <= small[0]) {
      smallSize--;
      if (num === small[0]) prune(small, true);
    } else {
      largeSize--;
      if (num === large[0]) prune(large, false);
    }
    balance();
  }

  function median() {
    if (k & 1) return small[0];
    return small[0] + (large[0] - small[0]) / 2;
  }

  var ans = [];
  for (var i = 0; i < nums.length; i++) {
    insert(nums[i]);
    if (i >= k) erase(nums[i - k]);
    if (i >= k - 1) ans.push(median());
  }
  return ans;
};
