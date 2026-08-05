// alice wins iff x+y is odd. Count pairs with x in [1,n], y in [1,m], x+y odd
// = oddN*evenM + evenN*oddM. O(1)
/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var flowerGame = function (n, m) {
  const oddN = Math.ceil(n / 2), evenN = Math.floor(n / 2);
  const oddM = Math.ceil(m / 2), evenM = Math.floor(m / 2);
  return oddN * evenM + evenN * oddM;
};
