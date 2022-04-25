/**
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function(root) {
  let first = null;
  let second = null;
  let prev = null;
  let cur = root;

  while (cur !== null) {
    if (cur.left === null) {
      if (prev !== null && prev.val > cur.val) {
        if (first === null) first = prev;
        second = cur;
      }
      prev = cur;
      cur = cur.right;
    } else {
      let pred = cur.left;
      while (pred.right !== null && pred.right !== cur) {
        pred = pred.right;
      }
      if (pred.right === null) {
        pred.right = cur;
        cur = cur.left;
      } else {
        pred.right = null;
        if (prev !== null && prev.val > cur.val) {
          if (first === null) first = prev;
          second = cur;
        }
        prev = cur;
        cur = cur.right;
      }
    }
  }

  if (first !== null && second !== null) {
    const tmp = first.val;
    first.val = second.val;
    second.val = tmp;
  }
};
