/**
 * @param {number[][]} arrays
 * @return {number}
 */
var maxDistance = function (arrays) {
  var runningMin = arrays[0][0];
  var runningMax = arrays[0][arrays[0].length - 1];
  var result = 0;

  for (var i = 1; i < arrays.length; i++) {
    var first = arrays[i][0];
    var last = arrays[i][arrays[i].length - 1];

    result = Math.max(
      result,
      Math.abs(last - runningMin),
      Math.abs(runningMax - first)
    );

    runningMin = Math.min(runningMin, first);
    runningMax = Math.max(runningMax, last);
  }

  return result;
};
