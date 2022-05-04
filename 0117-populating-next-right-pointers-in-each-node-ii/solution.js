/**
 * @param {Node} root
 * @return {Node}
 */
var connect = function(root) {
  let head = root;
  while (head) {
    const dummy = new Node(0);
    let tail = dummy; // last node of the next level's chain built so far
    for (let node = head; node; node = node.next) {
      if (node.left) {
        tail.next = node.left;
        tail = tail.next;
      }
      if (node.right) {
        tail.next = node.right;
        tail = tail.next;
      }
    }
    head = dummy.next; // move down to the first node of the next level
  }
  return root;
};
