// burn 5L at a time (50km); each time, transfer 1L from the additional tank if any
/**
 * @param {number} mainTank
 * @param {number} additionalTank
 * @return {number}
 */
var distanceTraveled = function (mainTank, additionalTank) {
  let dist = 0;
  while (mainTank >= 5) {
    mainTank -= 5;
    dist += 50;
    if (additionalTank > 0) { additionalTank--; mainTank++; }
  }
  return dist + mainTank * 10;
};
