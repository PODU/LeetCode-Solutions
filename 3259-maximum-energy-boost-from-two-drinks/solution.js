// DP: a[i] = best total ending by drinking A at hour i, b[i] similarly for B. To drink
// A at i you either drank A at i-1 (no switch) or switched, which costs the cleanse
// hour i-1 so the last boost was B at i-2. Hence
// a[i] = A[i] + max(a[i-1], b[i-2]),  b[i] = B[i] + max(b[i-1], a[i-2])
// answer = max(a[n-1], b[n-1]). O(n)
/**
 * @param {number[]} energyDrinkA
 * @param {number[]} energyDrinkB
 * @return {number}
 */
var maxEnergyBoost = function (energyDrinkA, energyDrinkB) {
  const n = energyDrinkA.length;
  // a2/a1 = a[i-2]/a[i-1]; likewise b
  let a2 = 0, a1 = 0, b2 = 0, b1 = 0;
  for (let i = 0; i < n; i++) {
    const a = energyDrinkA[i] + Math.max(a1, b2);
    const b = energyDrinkB[i] + Math.max(b1, a2);
    a2 = a1; a1 = a;
    b2 = b1; b1 = b;
  }
  return Math.max(a1, b1);
};
