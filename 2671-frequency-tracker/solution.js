// cnt: number -> occurrences. freq: occurrence-count -> how many numbers have it
// hasFrequency is O(1) via the freq map
var FrequencyTracker = function () {
  this.cnt = new Map();
  this.freq = new Map();
};
/**
 * @param {number} number
 * @return {void}
 */
FrequencyTracker.prototype.add = function (number) {
  const c = this.cnt.get(number) || 0;
  if (c > 0) this.freq.set(c, this.freq.get(c) - 1);
  this.cnt.set(number, c + 1);
  this.freq.set(c + 1, (this.freq.get(c + 1) || 0) + 1);
};
/**
 * @param {number} number
 * @return {void}
 */
FrequencyTracker.prototype.deleteOne = function (number) {
  const c = this.cnt.get(number) || 0;
  if (c === 0) return;
  this.freq.set(c, this.freq.get(c) - 1);
  this.cnt.set(number, c - 1);
  if (c - 1 > 0) this.freq.set(c - 1, (this.freq.get(c - 1) || 0) + 1);
};
/**
 * @param {number} frequency
 * @return {boolean}
 */
FrequencyTracker.prototype.hasFrequency = function (frequency) {
  return (this.freq.get(frequency) || 0) > 0;
};
