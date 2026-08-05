// sort meetings and sweep, counting covered days (merging overlaps via a running
// end pointer); answer = total days - covered. O(n log n)
/**
 * @param {number} days
 * @param {number[][]} meetings
 * @return {number}
 */
var countDays = function (days, meetings) {
  meetings.sort((a, b) => a[0] - b[0]);
  let covered = 0, end = 0;
  for (const [s, e] of meetings) {
    const start = Math.max(s, end + 1);
    if (e >= start) covered += e - start + 1;
    end = Math.max(end, e);
  }
  return days - covered;
};
