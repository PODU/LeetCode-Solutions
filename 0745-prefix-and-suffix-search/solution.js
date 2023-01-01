/**
 * @param {string[]} words
 */
var WordFilter = function (words) {
  this.map = new Map();
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const n = w.length;
    for (let s = 0; s <= n; s++) {
      const suffix = w.slice(n - s);
      for (let p = 0; p <= n; p++) {
        const prefix = w.slice(0, p);
        this.map.set(suffix + '#' + prefix, i);
      }
    }
  }
};

/**
 * @param {string} prefix
 * @param {string} suffix
 * @return {number} highest index of a word with the given prefix AND suffix, else -1
 */
WordFilter.prototype.f = function (prefix, suffix) {
  const key = suffix + '#' + prefix;
  return this.map.has(key) ? this.map.get(key) : -1;
};

