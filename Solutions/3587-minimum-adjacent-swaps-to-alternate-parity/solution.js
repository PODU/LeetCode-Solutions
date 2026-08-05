// never reorder same-parity elements, so the even elements keep their relative order and just slide to
// the designated even slots; the minimum number of swaps equals the total displacement of the evens,
/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
  const evenPos = [];
  let evenCnt = 0, oddCnt = 0;
  for (let i = 0; i < nums.length; i++) {
    if ((nums[i] & 1) === 0) { evenPos.push(i); evenCnt++; } else oddCnt++;
  }
  if (Math.abs(evenCnt - oddCnt) > 1) return -1;
  // cost placing evens at start positions t_i (either 2i or 2i+1)
  const cost = (offset) => {
    let s = 0;
    for (let i = 0; i < evenPos.length; i++) s += Math.abs(evenPos[i] - (2 * i + offset));
    return s;
  };
  if (evenCnt > oddCnt) return cost(0); // evens occupy even indices
  if (oddCnt > evenCnt) return cost(1); // evens occupy odd indices
  return Math.min(cost(0), cost(1)); // equal: try both
};
