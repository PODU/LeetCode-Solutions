// simulate: Alice removes 10, then each turn removes one fewer than the opponent just did. The
// player who cannot remove the required count loses. n <= 50 so the game is short
/**
 * @param {number} n
 * @return {boolean}
 */
var canAliceWin = function (n) {
  let take = 10, alice = true;
  while (n >= take) { n -= take; take--; alice = !alice; }
  // loop exits when the player to move (alice flag) cannot remove `take` stones -> that player loses
  return !alice;
};
