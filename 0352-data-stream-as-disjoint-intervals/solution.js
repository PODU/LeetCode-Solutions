var SummaryRanges = function () {
  /** @type {number[][]} sorted, disjoint, non-adjacent intervals */
  this.intervals = [];
};

/**
 * @param {number} value
 * @return {void}
 */
SummaryRanges.prototype.addNum = function (value) {
  const iv = this.intervals;

  // find first interval whose start > value
  let lo = 0;
  let hi = iv.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (iv[mid][0] <= value) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  const pos = lo; // insertion index among starts

  // already covered by the interval to the left?
  if (pos > 0 && iv[pos - 1][1] >= value) {
    return;
  }
  // already covered by the interval to the right (== value on its start)?
  if (pos < iv.length && iv[pos][0] <= value) {
    return;
  }

  iv.splice(pos, 0, [value, value]);

  // merge with right neighbor if adjacent/overlapping
  if (pos + 1 < iv.length && iv[pos + 1][0] <= iv[pos][1] + 1) {
    iv[pos][1] = Math.max(iv[pos][1], iv[pos + 1][1]);
    iv.splice(pos + 1, 1);
  }
  if (pos > 0 && iv[pos - 1][1] + 1 >= iv[pos][0]) {
    iv[pos - 1][1] = Math.max(iv[pos - 1][1], iv[pos][1]);
    iv.splice(pos, 1);
  }
};

/**
 * @return {number[][]}
 */
SummaryRanges.prototype.getIntervals = function () {
  return this.intervals.map((pair) => pair.slice());
};
