// the globally strongest player never loses, so a single sweep suffices: return
/**
 * @param {number[]} skills
 * @param {number} k
 * @return {number}
 */
var findWinningPlayer = function (skills, k) {
  let champ = 0, wins = 0;
  for (let i = 1; i < skills.length; i++) {
    if (skills[i] > skills[champ]) { champ = i; wins = 1; } else wins++;
    if (wins >= k) return champ;
  }
  return champ;
};
