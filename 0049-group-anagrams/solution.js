/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
  const map = new Map();
  const counts = new Int32Array(26);
  const A = 97; // 'a'

  for (const s of strs) {
    counts.fill(0);
    for (let i = 0; i < s.length; i++) {
      counts[s.charCodeAt(i) - A]++;
    }
    const key = counts.join(',');
    const group = map.get(key);
    if (group === undefined) {
      map.set(key, [s]);
    } else {
      group.push(s);
    }
  }

  return Array.from(map.values());
};
