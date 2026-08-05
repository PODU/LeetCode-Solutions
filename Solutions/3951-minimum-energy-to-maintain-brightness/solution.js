// bulbs * total union length of the intervals. O(k log k)
/**
 * @param {number} n
 * @param {number} brightness
 * @param {number[][]} intervals
 * @return {number}
 */
var minEnergy = function (n, brightness, intervals) {
  const bulbs = Math.ceil(brightness / 3);
  intervals.sort((a, b) => a[0] - b[0]);
  let time = 0;
  let curS = intervals[0][0], curE = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    const [s, e] = intervals[i];
    if (s <= curE + 1) {
      if (e > curE) curE = e;
    } else {
      time += curE - curS + 1;
      curS = s;
      curE = e;
    }
  }
  time += curE - curS + 1;
  return bulbs * time;
};
