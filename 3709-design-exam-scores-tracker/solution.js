// totalScore(a, b) = (prefix sum up to the last time <= b) - (prefix sum up to the last time < a), found by binary
// search over the times array. Each record O(1), each query O(log n)
var ExamTracker = function () {
  this.times = [];
  this.prefix = [0]; // prefix[i] = sum of first i scores
};
/**
 * @param {number} time
 * @param {number} score
 * @return {void}
 */
ExamTracker.prototype.record = function (time, score) {
  this.times.push(time);
  this.prefix.push(this.prefix[this.prefix.length - 1] + score);
};
/**
 * @param {number} startTime
 * @param {number} endTime
 * @return {number}
 */
ExamTracker.prototype.totalScore = function (startTime, endTime) {
  // count of times <= x
  const countLE = (x) => {
    let lo = 0, hi = this.times.length; // first index with time > x
    while (lo < hi) { const mid = (lo + hi) >> 1; if (this.times[mid] <= x) lo = mid + 1; else hi = mid; }
    return lo;
  };
  return this.prefix[countLE(endTime)] - this.prefix[countLE(startTime - 1)];
};
