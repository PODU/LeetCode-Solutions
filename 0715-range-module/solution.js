// maintains a set of disjoint, sorted half-open intervals [start, end)

var RangeModule = function () {
  /** @type {number[][]} sorted, disjoint, non-adjacent half-open intervals [start, end) */
  this.ranges = [];
};

/**
 * @param {number} left
 * @param {number} right
 * @return {void}
 */
RangeModule.prototype.addRange = function (left, right) {
  var result = [];
  var placed = false;
  for (var i = 0; i < this.ranges.length; i++) {
    var start = this.ranges[i][0];
    var end = this.ranges[i][1];
    if (end < left) {
      result.push([start, end]);
    } else if (right < start) {
      // interval entirely after the new one
      if (!placed) {
        result.push([left, right]);
        placed = true;
      }
      result.push([start, end]);
    } else {
      left = Math.min(left, start);
      right = Math.max(right, end);
    }
  }
  if (!placed) result.push([left, right]);
  this.ranges = result;
};

/**
 * @param {number} left
 * @param {number} right
 * @return {boolean} true iff [left, right) is fully inside one stored interval.
 */
RangeModule.prototype.queryRange = function (left, right) {
  for (var i = 0; i < this.ranges.length; i++) {
    if (this.ranges[i][0] <= left && right <= this.ranges[i][1]) return true;
    if (this.ranges[i][0] > left) break;
  }
  return false;
};

/**
 * @param {number} left
 * @param {number} right
 * @return {void}
 */
RangeModule.prototype.removeRange = function (left, right) {
  var result = [];
  for (var i = 0; i < this.ranges.length; i++) {
    var start = this.ranges[i][0];
    var end = this.ranges[i][1];
    if (end <= left || start >= right) {
      // no overlap
      result.push([start, end]);
    } else {
      // keep any left remainder and any right remainder
      if (start < left) result.push([start, left]);
      if (end > right) result.push([right, end]);
    }
  }
  this.ranges = result;
};

