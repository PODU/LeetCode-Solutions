# 3915. Maximum Sum of Alternating Subsequence With Distance at Least K

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Segment Tree
**Link:** https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/

## Problem

dpUp[i]/dpDown[i] = best sum ending at i having just gone up/down (or singleton). Predecessors need index <= i-k and smaller/larger value: two max-BITs over compressed values with delayed insertion. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
