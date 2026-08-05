/**
 * @param {number[]} nums
 * @return {number}
 */
var arrayNesting = function (nums) {
  const n = nums.length;
  const visited = new Uint8Array(n);
  let longest = 0;

  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    let count = 0;
    let k = i;
    while (!visited[k]) {
      visited[k] = 1;
      k = nums[k];
      count++;
    }
    if (count > longest) longest = count;
  }

  return longest;
};
