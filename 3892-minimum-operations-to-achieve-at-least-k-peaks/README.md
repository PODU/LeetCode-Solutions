# 3892. Minimum Operations to Achieve At Least K Peaks

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/

## Problem

Only chosen (non-adjacent, circular) peaks get raised; peak cost is max(0, max(neighbors) + 1 - value). Min-cost k-independent-set on the cycle: two path DPs (index 0 excluded / index 0 forced). O(n * k).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
