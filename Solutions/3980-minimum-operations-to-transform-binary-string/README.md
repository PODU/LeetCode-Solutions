# 3980. Minimum Operations to Transform Binary String

**Difficulty:** Medium
**Topics:** String, Greedy, Counting
**Link:** https://leetcode.com/problems/minimum-operations-to-transform-binary-string/

## Problem

Cost = 3C + ones(s2) - ones(s1) where C = pair-clears; minimize C by greedily covering every index with s1='1', s2='0' via edges (i,i+1), last index falls back to (n-2,n-1). n==1 with 1->0 impossible. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
