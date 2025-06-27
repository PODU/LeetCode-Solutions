/**
 * @param {string} s
 * @return {number}
 */
var countKeyChanges = function (s) {
  const t = s.toLowerCase();
  let c = 0;
  for (let i = 1; i < t.length; i++) if (t[i] !== t[i - 1]) c++;
  return c;
};
