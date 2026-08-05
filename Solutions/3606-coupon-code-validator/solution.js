/**
 * @param {string[]} code
 * @param {string[]} businessLine
 * @param {boolean[]} isActive
 * @return {string[]}
 */
var validateCoupons = function (code, businessLine, isActive) {
  const order = { electronics: 0, grocery: 1, pharmacy: 2, restaurant: 3 };
  const re = /^[A-Za-z0-9_]+$/;
  const valid = [];
  for (let i = 0; i < code.length; i++) {
    if (!isActive[i]) continue;
    if (!code[i] || !re.test(code[i])) continue;
    if (!(businessLine[i] in order)) continue;
    valid.push([order[businessLine[i]], code[i]]);
  }
  valid.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
  return valid.map((v) => v[1]);
};
