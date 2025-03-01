// recurse arrays/objects; drop keys whose (recursively compacted) value is falsy
// nested arrays/objects are always truthy, so they are kept even when empty
/**
 * @param {Object|Array} obj
 * @return {Object|Array}
 */
var compactObject = function (obj) {
  const compact = (v) => (typeof v === 'object' && v !== null ? compactObject(v) : v);
  if (Array.isArray(obj)) {
    const res = [];
    for (const v of obj) {
      const c = compact(v);
      if (c) res.push(c);
    }
    return res;
  }
  const res = {};
  for (const k in obj) {
    const c = compact(obj[k]);
    if (c) res[k] = c;
  }
  return res;
};
