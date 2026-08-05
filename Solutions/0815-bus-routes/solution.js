/**
 * @param {number[][]} routes
 * @param {number} source
 * @param {number} target
 * @return {number}
 */
var numBusesToDestination = function(routes, source, target) {
  if (source === target) return 0;

  const stopToRoutes = new Map();
  for (let r = 0; r < routes.length; r++) {
    for (const stop of routes[r]) {
      if (!stopToRoutes.has(stop)) stopToRoutes.set(stop, []);
      stopToRoutes.get(stop).push(r);
    }
  }

  if (!stopToRoutes.has(source) || !stopToRoutes.has(target)) return -1;

  const visitedRoutes = new Set();
  const visitedStops = new Set();
  let queue = [];

  for (const r of stopToRoutes.get(source)) {
    visitedRoutes.add(r);
    queue.push(r);
  }
  visitedStops.add(source);

  let buses = 1;
  while (queue.length) {
    const next = [];
    for (const r of queue) {
      for (const stop of routes[r]) {
        if (stop === target) return buses;
        if (visitedStops.has(stop)) continue;
        visitedStops.add(stop);
        for (const nr of stopToRoutes.get(stop)) {
          if (!visitedRoutes.has(nr)) {
            visitedRoutes.add(nr);
            next.push(nr);
          }
        }
      }
    }
    queue = next;
    buses++;
  }

  return -1;
};
