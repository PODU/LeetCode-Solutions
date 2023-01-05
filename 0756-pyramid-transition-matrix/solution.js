/**
 * @param {string} bottom
 * @param {string[]} allowed
 * @return {boolean}
 */
var pyramidTransition = function(bottom, allowed) {
  const map = new Map();
  for (const a of allowed) {
    const base = a.slice(0, 2);
    if (!map.has(base)) map.set(base, []);
    map.get(base).push(a[2]);
  }

  const failed = new Set();

  const build = (row) => {
    if (row.length === 1) return true;
    if (failed.has(row)) return false;

    const search = (idx, next) => {
      if (idx === row.length - 1) return build(next);
      const tops = map.get(row.slice(idx, idx + 2));
      if (!tops) return false;
      for (const t of tops) {
        if (search(idx + 1, next + t)) return true;
      }
      return false;
    };

    const ok = search(0, '');
    if (!ok) failed.add(row);
    return ok;
  };

  return build(bottom);
};
