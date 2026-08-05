// 12-hour "HH:MM"; fill each '?' greedily for the latest valid time (hours 00-11,
// minutes 00-59). O(1)
/**
 * @param {string} s
 * @return {string}
 */
var findLatestTime = function (s) {
  const c = s.split('');
  if (c[0] === '?') c[0] = (c[1] === '?' || +c[1] <= 1) ? '1' : '0';
  if (c[1] === '?') c[1] = c[0] === '1' ? '1' : '9';
  if (c[3] === '?') c[3] = '5';
  if (c[4] === '?') c[4] = '9';
  return c.join('');
};
