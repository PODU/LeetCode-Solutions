/**
 * @param {string[][]} tickets
 * @return {string[]}
 */
var findItinerary = function(tickets) {
    const graph = new Map();
    for (const [from] of tickets) {
        if (!graph.has(from)) graph.set(from, []);
    }
    // sort descending so pop() yields the lexicographically smallest destination
    tickets.sort((a, b) => (a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0));
    for (const [from, to] of tickets) {
        graph.get(from).push(to);
    }

    const route = [];
    const stack = ['JFK'];
    while (stack.length > 0) {
        const airport = stack[stack.length - 1];
        const dests = graph.get(airport);
        if (dests && dests.length > 0) {
            stack.push(dests.pop());
        } else {
            route.push(stack.pop());
        }
    }
    return route.reverse();
};
