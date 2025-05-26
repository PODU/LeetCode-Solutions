// group per employee, convert times to minutes, sort; high-access iff some three
// consecutive accesses fit inside a strict one-hour span. O(n log n)
/**
 * @param {string[][]} access_times
 * @return {string[]}
 */
var findHighAccessEmployees = function (access_times) {
  const byName = new Map();
  for (const [name, t] of access_times) {
    const mins = parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(2), 10);
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name).push(mins);
  }
  const res = [];
  for (const [name, arr] of byName) {
    arr.sort((a, b) => a - b);
    for (let i = 0; i + 2 < arr.length; i++) {
      if (arr[i + 2] - arr[i] < 60) { res.push(name); break; }
    }
  }
  return res;
};
