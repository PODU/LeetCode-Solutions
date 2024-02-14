# 1751. Maximum Number of Events That Can Be Attended II

**Difficulty:** Hard
**Topics:** Array, Binary Search, DP, Sorting
**Link:** https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/

## Problem

Sort by start; dp[i][j]=max(skip, val+dp[next][j-1]); binary search next. O(n log n + nk).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
