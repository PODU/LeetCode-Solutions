var MedianFinder = function() {
  this.lo = []; // max-heap (smaller half)
  this.hi = []; // min-heap (larger half)
};

/**
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function(num) {
  var lo = this.lo, hi = this.hi;

  // sift up on a max-heap
  var siftUpMax = function(i) {
    while (i > 0) {
      var p = (i - 1) >> 1;
      if (lo[p] >= lo[i]) break;
      var t = lo[p]; lo[p] = lo[i]; lo[i] = t;
      i = p;
    }
  };
  var siftDownMax = function(i) {
    var n = lo.length;
    while (true) {
      var l = 2 * i + 1, r = 2 * i + 2, largest = i;
      if (l < n && lo[l] > lo[largest]) largest = l;
      if (r < n && lo[r] > lo[largest]) largest = r;
      if (largest === i) break;
      var t = lo[largest]; lo[largest] = lo[i]; lo[i] = t;
      i = largest;
    }
  };
  var siftUpMin = function(i) {
    while (i > 0) {
      var p = (i - 1) >> 1;
      if (hi[p] <= hi[i]) break;
      var t = hi[p]; hi[p] = hi[i]; hi[i] = t;
      i = p;
    }
  };
  var siftDownMin = function(i) {
    var n = hi.length;
    while (true) {
      var l = 2 * i + 1, r = 2 * i + 2, smallest = i;
      if (l < n && hi[l] < hi[smallest]) smallest = l;
      if (r < n && hi[r] < hi[smallest]) smallest = r;
      if (smallest === i) break;
      var t = hi[smallest]; hi[smallest] = hi[i]; hi[i] = t;
      i = smallest;
    }
  };

  // push into lo first, then move lo's max into hi to keep order invariant
  lo.push(num);
  siftUpMax(lo.length - 1);

  hi.push(lo[0]);
  siftUpMin(hi.length - 1);
  lo[0] = lo[lo.length - 1];
  lo.pop();
  if (lo.length) siftDownMax(0);

  // rebalance so lo never has fewer elements than hi
  if (hi.length > lo.length) {
    lo.push(hi[0]);
    siftUpMax(lo.length - 1);
    hi[0] = hi[hi.length - 1];
    hi.pop();
    if (hi.length) siftDownMin(0);
  }
};

/**
 * @return {number}
 */
MedianFinder.prototype.findMedian = function() {
  if (this.lo.length > this.hi.length) return this.lo[0];
  return (this.lo[0] + this.hi[0]) / 2;
};

