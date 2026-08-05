# 3939. Count Non Adjacent Subsets in a Rooted Tree

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Tree, Depth-First Search
**Link:** https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/

## Problem

Tree DP: per node (taken/not, residue mod k) counts; children convolve (taken child forbidden under taken parent). Subtract the empty subset. O(n k^2).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
