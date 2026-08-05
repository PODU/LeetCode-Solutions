/**
 * @param {number[][]} roads
 * @param {number} seats
 * @return {number}
 */
var minimumFuelCost = function(roads, seats) {
    const n = roads.length + 1;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of roads) { adj[a].push(b); adj[b].push(a); }

    const people = new Array(n).fill(1);
    const parent = new Array(n).fill(-1);
    let fuel = 0;

    const order = [];
    const stack = [0];
    const visited = new Array(n).fill(false);
    visited[0] = true;
    while (stack.length) {
        const u = stack.pop();
        order.push(u);
        for (const v of adj[u]) if (!visited[v]) { visited[v] = true; parent[v] = u; stack.push(v); }
    }
    // process in reverse (children before parents)
    for (let i = order.length - 1; i >= 0; i--) {
        const u = order[i];
        if (u !== 0) {
            fuel += Math.ceil(people[u] / seats);
            people[parent[u]] += people[u];
        }
    }
    return fuel;
};
