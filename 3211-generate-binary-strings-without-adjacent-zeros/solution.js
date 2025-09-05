// backtrack building each position; a '0' is allowed only if the previous
/**
 * @param {number} n
 * @return {string[]}
 */
var validStrings = function (n) {
  const res = [], cur = [];
  const rec = (i) => {
    if (i === n) { res.push(cur.join('')); return; }
    cur.push('1'); rec(i + 1); cur.pop();
    if (i === 0 || cur[i - 1] !== '0') { cur.push('0'); rec(i + 1); cur.pop(); }
  };
  rec(0);
  return res;
};
