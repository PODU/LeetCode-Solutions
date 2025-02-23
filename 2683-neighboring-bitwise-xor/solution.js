// of all derived must be 0 for a valid original to exist. O(n)
/**
 * @param {number[]} derived
 * @return {boolean}
 */
var doesValidArrayExist = function (derived) {
  let x = 0;
  for (const d of derived) x ^= d;
  return x === 0;
};
