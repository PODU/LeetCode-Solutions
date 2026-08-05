// always attack the cheapest enemy for points; once you have a point you can
/**
 * @param {number[]} enemyEnergies
 * @param {number} currentEnergy
 * @return {number}
 */
var maximumPoints = function (enemyEnergies, currentEnergy) {
  const minE = Math.min(...enemyEnergies);
  if (currentEnergy < minE) return 0;
  const sum = enemyEnergies.reduce((a, b) => a + b, 0);
  const pool = currentEnergy + (sum - minE);
  return Math.floor(pool / minE);
};
