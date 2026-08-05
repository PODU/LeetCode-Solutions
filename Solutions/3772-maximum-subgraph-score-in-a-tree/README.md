# 3772. Maximum Subgraph Score in a Tree

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Tree, Depth-First Search
**Link:** https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/

## Problem

Rerooting: w[i] = good ? 1 : -1; down[i] = w[i] + sum max(0, down[child]). A[p] = w[p] + max(0, up[p]) + sum max(0, down[c]) = down[p] + max(0, up[p]); up[c] = A[p] - max(0, down[c]); answer[i] = A[i]. Iterative DFS. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
