/**
 * @param {number} buckets
 * @param {number} minutesToDie
 * @param {number} minutesToTest
 * @return {number}
 */
var poorPigs = function(buckets, minutesToDie, minutesToTest) {
  if (buckets <= 1) return 0;

  const states = Math.floor(minutesToTest / minutesToDie) + 1;

  let pigs = 0;
  let reachable = 1; // states ** pigs
  while (reachable < buckets) {
    reachable *= states;
    pigs++;
  }

  return pigs;
};
