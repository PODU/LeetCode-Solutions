var MyCalendar = function() {
  this.intervals = []; // sorted by start, each [start, end)
};

/**
 * @param {number} start
 * @param {number} end
 * @return {boolean}
 */
MyCalendar.prototype.book = function(start, end) {
  const arr = this.intervals;

  // binary search for the first interval whose start >= `start`
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid][0] < start) lo = mid + 1;
    else hi = mid;
  }

  // check the interval before the insertion point
  if (lo > 0 && arr[lo - 1][1] > start) return false;
  // check the interval at the insertion point
  if (lo < arr.length && arr[lo][0] < end) return false;

  arr.splice(lo, 0, [start, end]);
  return true;
};

