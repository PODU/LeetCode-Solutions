# 3956. Maximum Sum of M Non-Overlapping Subarrays I

**Difficulty:** Hard
**Topics:** Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue
**Link:** https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/

## Problem

dp[j][i] = best with j subarrays in prefix i; ending a subarray at i takes max over t in [i-r, i-l] of dp[j-1][t] - pref[t], a sliding-window max via monotonic deque. O(n * m).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
