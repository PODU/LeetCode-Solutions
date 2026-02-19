// the final string can be up to 1e15 long, so instead of building it we record each operation with the
// and '%' mirrors the index (k -> prevLen-1-k). O(|s|)
/**
 * @param {string} s
 * @param {number} k
 * @return {character}
 */
var processStr = function (s, k) {
  const ops = [];
  let len = 0;
  for (const ch of s) {
    if (ch === '*') { ops.push({ t: 42, prev: len }); if (len > 0) len -= 1; }
    else if (ch === '#') { ops.push({ t: 35, prev: len }); len *= 2; }
    else if (ch === '%') { ops.push({ t: 37, prev: len }); }
    else { ops.push({ t: 97, prev: len, ch }); len += 1; }
  }
  if (k >= len) return '.';
  let idx = k;
  for (let i = ops.length - 1; i >= 0; i--) {
    const op = ops[i], p = op.prev;
    if (op.t === 97) { // append: last char sits at index p
      if (idx === p) return op.ch;
    } else if (op.t === 42) { // '*': removed the last char; index unchanged
    } else if (op.t === 35) { // '#': duplicate; second half maps to first
      if (idx >= p) idx -= p;
    } else { // '%': reverse
      idx = p - 1 - idx;
    }
  }
  return '.';
};
