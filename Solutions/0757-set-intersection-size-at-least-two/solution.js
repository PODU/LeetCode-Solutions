/**
 * @param {number[][]} intervals
 * @return {number}
 */
var intersectionSizeTwo = function(intervals) {
  intervals.sort((a, b) => a[1] - b[1] || b[0] - a[0]);

  let count = 0;
  let p1 = -1; // second largest chosen point
  let p2 = -1; // largest chosen point

  for (const [start, end] of intervals) {
    const has1 = start <= p1; // p1 inside interval
    const has2 = start <= p2; // p2 inside interval

    if (has1 && has2) continue; // already two points inside

    if (has2) {
      // only the larger point is inside; add one more from the right end
      p1 = p2;
      p2 = end;
      count += 1;
    } else {
      p1 = end - 1;
      p2 = end;
      count += 2;
    }
  }

  return count;
};
