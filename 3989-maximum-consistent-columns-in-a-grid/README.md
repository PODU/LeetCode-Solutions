# 3989. Maximum Consistent Columns in a Grid

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/

## Problem

LIS-style DP over columns: dp[j] = 1 + max dp[i] over i < j with |grid[r][j]-grid[r][i]| <= limit for every row. O(n^2 m) with early exits.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
