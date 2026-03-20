// A task [s, t] finishes at s + t; the earliest any task finishes is the minimum of those. O(n)
/**
 * @param {number[][]} tasks
 * @return {number}
 */
var earliestTime = function (tasks) {
  let best = Infinity;
  for (const [s, t] of tasks) if (s + t < best) best = s + t;
  return best;
};
