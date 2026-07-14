# 3957. Maximum Sum of M Non-Overlapping Subarrays II

**Difficulty:** Hard
**Topics:** Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue
**Link:** https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/

## Problem

Aliens trick (wqs binary search): penalize each subarray by integer lambda, run the O(n) monotonic-deque dp (window [i-r, i-l] over dp[t]-pref[t]), tie-breaking on minimum subarray count. Binary search the smallest lambda whose min-count optimum uses <= m subarrays; answer g(lambda) + lambda*m. If even lambda=0 uses no subarray (all sums <= 0), take the best single subarray. O(n log(maxSum)).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
