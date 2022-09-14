/**
 * @param {number} maxChoosableInteger
 * @param {number} desiredTotal
 * @return {boolean}
 */
var canIWin = function(maxChoosableInteger, desiredTotal) {
  const total = (maxChoosableInteger * (maxChoosableInteger + 1)) / 2;
  if (total < desiredTotal) return false;
  if (desiredTotal <= 0) return true;

  const memo = new Map();

  const dfs = (used, remaining) => {
    if (memo.has(used)) return memo.get(used);
    for (let i = 1; i <= maxChoosableInteger; i++) {
      const bit = 1 << i;
      if (used & bit) continue;
      // win by reaching the target, or by forcing the opponent to lose
      if (i >= remaining || !dfs(used | bit, remaining - i)) {
        memo.set(used, true);
        return true;
      }
    }
    memo.set(used, false);
    return false;
  };

  return dfs(0, desiredTotal);
};
