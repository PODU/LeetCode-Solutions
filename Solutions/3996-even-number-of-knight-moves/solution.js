// every knight move flips square color, so any path between same-color squares
// color, i.e. (x1+y1+x2+y2) even. O(1)
/**
 * @param {number[]} start
 * @param {number[]} target
 * @return {boolean}
 */
var canReach = function (start, target) {
  return (start[0] + start[1] + target[0] + target[1]) % 2 === 0;
};
