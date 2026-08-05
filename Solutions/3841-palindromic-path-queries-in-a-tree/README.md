# 3841. Palindromic Path Queries in a Tree

**Difficulty:** Hard
**Topics:** Array, String, Divide and Conquer, Bit Manipulation, Tree, Depth-First Search, Segment Tree
**Link:** https://leetcode.com/problems/palindromic-path-queries-in-a-tree/

## Problem

Letter-parity mask M[u] (xor root->u). Path u-v rearranges to a palindrome iff popcount(M[u] ^ M[v] ^ bit(s[lca])) <= 1. Updates xor a letter-pair bit over the node's subtree: Euler tour + Fenwick of xor deltas (range update, prefix-point query). LCA via binary lifting. O((n + q) log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
