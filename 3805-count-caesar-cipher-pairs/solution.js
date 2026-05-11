// normalize each word by shifting so the first letter is 'a'; similar words
/**
 * @param {string[]} words
 * @return {number}
 */
var countPairs = function (words) {
  const map = new Map();
  for (const w of words) {
    const shift = w.charCodeAt(0) - 97;
    let key = '';
    for (let i = 0; i < w.length; i++) {
      key += String.fromCharCode(97 + ((w.charCodeAt(i) - 97 - shift + 26) % 26));
    }
    map.set(key, (map.get(key) || 0) + 1);
  }
  let ans = 0;
  for (const c of map.values()) ans += c * (c - 1) / 2;
  return ans;
};
