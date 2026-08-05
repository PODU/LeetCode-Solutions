// 2 up to the target character, and every intermediate string shows. So for position i she
// produces prefix+'a', prefix+'b', ..., prefix+target[i], then prefix grows by target[i]
/**
 * @param {string} target
 * @return {string[]}
 */
var stringSequence = function (target) {
  const res = [];
  let prefix = '';
  for (const ch of target) {
    const end = ch.charCodeAt(0);
    for (let c = 97; c <= end; c++) res.push(prefix + String.fromCharCode(c));
    prefix += ch;
  }
  return res;
};
