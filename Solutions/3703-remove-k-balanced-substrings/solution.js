// A k-balanced block is k '(' immediately followed by k ')'. Scan with a stack of runs [char, count]. Adding ')'
// grows the top ')' run; when it reaches exactly k and the run directly beneath is '(' with count >= k, one block is
// removed: drop the ')' run and subtract k from the '(' run (popping it if it hits 0). This exposes whatever was
// below and lets removals cascade, exactly matching "repeatedly remove until none remain". Rebuild the leftover
// O(n)
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeSubstring = function (s, k) {
  const chars = []; // run characters
  const cnts = []; // run lengths
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (chars.length && chars[chars.length - 1] === ch) {
      cnts[cnts.length - 1]++;
    } else {
      chars.push(ch); cnts.push(1);
    }
    if (ch === ')' && cnts[cnts.length - 1] === k) {
      // check the run beneath: must be '(' with >= k
      const below = chars.length - 2;
      if (below >= 0 && chars[below] === '(' && cnts[below] >= k) {
        chars.pop(); cnts.pop(); // remove the k ')'
        cnts[below] -= k; // remove k '('
        if (cnts[below] === 0) { chars.splice(below, 1); cnts.splice(below, 1); }
      }
    }
  }
  const parts = [];
  for (let i = 0; i < chars.length; i++) parts.push(chars[i].repeat(cnts[i]));
  return parts.join('');
};
