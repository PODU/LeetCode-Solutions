/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
// if the hand can't be split evenly, fail fast. Otherwise count each
var isNStraightHand = function(hand, groupSize) {
  if (hand.length % groupSize !== 0) return false;

  const counts = new Map();
  for (const card of hand) {
    counts.set(card, (counts.get(card) || 0) + 1);
  }

  const keys = [...counts.keys()].sort((a, b) => a - b);

  for (const start of keys) {
    const need = counts.get(start);
    if (need <= 0) continue;

    for (let v = start; v < start + groupSize; v++) {
      const have = counts.get(v) || 0;
      if (have < need) return false;
      counts.set(v, have - need);
    }
  }

  return true;
};
