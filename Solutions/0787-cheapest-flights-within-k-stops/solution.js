/**
 * @param {number} n
 * @param {number[][]} flights - [from, to, price]
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
// bellman-Ford limited to k+1 relaxation rounds
var findCheapestPrice = function(n, flights, src, dst, k) {
    let dist = new Array(n).fill(Infinity);
    dist[src] = 0;

    for (let round = 0; round <= k; round++) {
        const prev = dist.slice();
        for (const [from, to, price] of flights) {
            if (prev[from] !== Infinity && prev[from] + price < dist[to]) {
                dist[to] = prev[from] + price;
            }
        }
    }

    return dist[dst] === Infinity ? -1 : dist[dst];
};
