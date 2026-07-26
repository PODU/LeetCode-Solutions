// convert both to seconds, subtract. O(1)
/**
 * @param {string} startTime
 * @param {string} endTime
 * @return {number}
 */
var secondsBetweenTimes = function (startTime, endTime) {
  const sec = (t) => +t.slice(0, 2) * 3600 + +t.slice(3, 5) * 60 + +t.slice(6, 8);
  return sec(endTime) - sec(startTime);
};
