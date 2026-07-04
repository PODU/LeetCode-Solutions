// suffix automaton over the integer sequence; substrings occurring exactly
// link.len + 1. Answer = min over such states. O(n log sigma)
/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestUniqueSubarray = function (nums) {
  const n = nums.length;
  const maxStates = 2 * n + 5;
  const len = new Int32Array(maxStates);
  const link = new Int32Array(maxStates).fill(-1);
  const cnt = new Float64Array(maxStates);
  const trans = [new Map()];
  let last = 0, size = 1;
  const newState = () => {
    trans.push(new Map());
    return size++;
  };
  for (const ch of nums) {
    const cur = newState();
    len[cur] = len[last] + 1;
    cnt[cur] = 1;
    let p = last;
    while (p !== -1 && !trans[p].has(ch)) {
      trans[p].set(ch, cur);
      p = link[p];
    }
    if (p === -1) link[cur] = 0;
    else {
      const q = trans[p].get(ch);
      if (len[p] + 1 === len[q]) link[cur] = q;
      else {
        const clone = newState();
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        trans[clone] = new Map(trans[q]);
        cnt[clone] = 0;
        while (p !== -1 && trans[p].get(ch) === q) {
          trans[p].set(ch, clone);
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
  }
  const order = [];
  for (let i = 1; i < size; i++) order.push(i);
  order.sort((a, b) => len[b] - len[a]);
  for (const v of order) if (link[v] > 0 || link[v] === 0) cnt[link[v]] += cnt[v];
  let ans = Infinity;
  for (let v = 1; v < size; v++) {
    if (cnt[v] === 1) {
      const minLen = len[link[v]] + 1;
      if (minLen < ans) ans = minLen;
    }
  }
  return ans;
};
