/**
 * @param {string[]} timePoints
 * @return {number}
 */
var findMinDifference = function(timePoints) {
  if (timePoints.length > 1440) return 0; // pigeonhole: a duplicate must exist

  const minutes = timePoints.map((t) => {
    const [h, m] = t.split(':');
    return parseInt(h, 10) * 60 + parseInt(m, 10);
  });

  minutes.sort((a, b) => a - b);

  let min = 1440 - minutes[minutes.length - 1] + minutes[0]; // wrap-around
  for (let i = 1; i < minutes.length; i++) {
    min = Math.min(min, minutes[i] - minutes[i - 1]);
  }

  return min;
};
