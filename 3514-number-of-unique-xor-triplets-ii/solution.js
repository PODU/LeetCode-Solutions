// each with every distinct value to get all a^b^c, counting distinct results. Values < 2048 so the
// bitset is small. O(V^2 + SZ*V)
/**
 * @param {number[]} nums
 * @return {number}
 */
var uniqueXorTriplets = function (nums) {
  const vals = [...new Set(nums)];
  let maxv = 0; for (const v of vals) if (v > maxv) maxv = v;
  let bits = 1; while ((1 << bits) <= maxv) bits++;
  const SZ = 1 << bits;
  const pair = new Uint8Array(SZ);
  for (let i = 0; i < vals.length; i++) for (let j = i; j < vals.length; j++) pair[vals[i] ^ vals[j]] = 1;
  const triple = new Uint8Array(SZ);
  for (let p = 0; p < SZ; p++) if (pair[p]) for (const v of vals) triple[p ^ v] = 1;
  let c = 0; for (let i = 0; i < SZ; i++) if (triple[i]) c++;
  return c;
};
