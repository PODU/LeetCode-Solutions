// group elements by their limit value v. When the active count first reaches x, every element with limit
// <= x is permanently burned. For a group with limit v you can activate at most v of them: activate them
/**
 * @param {number[]} value
 * @param {number[]} limit
 * @return {number}
 */
var maxTotal = function (value, limit) {
  const n = value.length;
  const groups = new Map(); // limit -> array of values
  for (let i = 0; i < n; i++) {
    let g = groups.get(limit[i]);
    if (!g) { g = []; groups.set(limit[i], g); }
    g.push(value[i]);
  }
  let total = 0;
  for (const [v, arr] of groups) {
    arr.sort((a, b) => b - a);
    const take = Math.min(arr.length, v);
    for (let i = 0; i < take; i++) total += arr[i];
  }
  return total;
};
