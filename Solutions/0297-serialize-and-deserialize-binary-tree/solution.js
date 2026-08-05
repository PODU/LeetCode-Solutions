// preorder traversal with '#' markers for null children, comma-joined into a single string

/**
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function(root) {
  var out = [];
  var dfs = function(node) {
    if (!node) {
      out.push('#');
      return;
    }
    out.push(node.val);
    dfs(node.left);
    dfs(node.right);
  };
  dfs(root);
  return out.join(',');
};

/**
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function(data) {
  var tokens = data.split(',');
  var i = 0;
  var build = function() {
    var token = tokens[i++];
    if (token === '#') return null;
    var node = new TreeNode(Number(token));
    node.left = build();
    node.right = build();
    return node;
  };
  return build();
};

