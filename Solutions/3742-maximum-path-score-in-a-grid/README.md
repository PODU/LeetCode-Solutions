# 3742. Maximum Path Score in a Grid

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Matrix
**Link:** https://leetcode.com/problems/maximum-path-score-in-a-grid/

## Problem

DP over (row, col, cost): cost of a path <= m+n-1, so cap C = min(k, m+n-1). dp[j][c] = max score at (i,j) with total cost exactly c; roll rows. O(m*n*C).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
