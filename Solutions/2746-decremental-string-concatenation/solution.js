// either prepend or append, saving one char when adjacent ends match. O(n*26^2)
/**
 * @param {string[]} words
 * @return {number}
 */
var minimizeConcatenatedLength = function (words) {
  const n = words.length;
  const memo = new Map();
  const dfs = (i, f, l) => {
    if (i === n) return 0;
    const key = i * 676 + f * 26 + l;
    if (memo.has(key)) return memo.get(key);
    const w = words[i];
    const wf = w.charCodeAt(0) - 97, wl = w.charCodeAt(w.length - 1) - 97;
    const len = w.length;
    const opt1 = len - (l === wf ? 1 : 0) + dfs(i + 1, f, wl); // append
    const opt2 = len - (wl === f ? 1 : 0) + dfs(i + 1, wf, l); // prepend
    const res = Math.min(opt1, opt2);
    memo.set(key, res);
    return res;
  };
  const w0 = words[0];
  return w0.length + dfs(1, w0.charCodeAt(0) - 97, w0.charCodeAt(w0.length - 1) - 97);
};
