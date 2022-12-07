/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var repeatedStringMatch = function(a, b) {
  let count = Math.ceil(b.length / a.length);
  let repeated = a.repeat(count);

  if (repeated.indexOf(b) !== -1) return count;

  repeated += a;
  count += 1;
  if (repeated.indexOf(b) !== -1) return count;

  return -1;
};
