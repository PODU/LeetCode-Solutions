# 3786. Total Sum of Interaction Cost in Tree Groups

**Difficulty:** Hard
**Topics:** Array, Tree, Depth-First Search
**Link:** https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/

## Problem

Distance sum per group = sum over edges of c * (tot - c) where c = group members in the child subtree. Iterative DFS with per-node 20-slot counts. O(20n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
