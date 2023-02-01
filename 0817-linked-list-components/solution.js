/**
 * @param {ListNode} head
 * @param {number[]} nums
 * @return {number}
 */
var numComponents = function(head, nums) {
  const set = new Set(nums);
  let count = 0;
  for (let node = head; node !== null; node = node.next) {
    if (set.has(node.val) && (node.next === null || !set.has(node.next.val))) {
      count++;
    }
  }
  return count;
};
