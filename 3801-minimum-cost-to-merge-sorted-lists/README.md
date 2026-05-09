# 3801. Minimum Cost to Merge Sorted Lists

**Difficulty:** Hard
**Topics:** Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation
**Link:** https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/

## Problem

<= 12 lists: subset DP. For each mask precompute total length and median (left-middle = ceil(len/2)-th smallest, via value binary search over per-list counts). dp[mask] = min over submask splits of dp[A] + dp[B] + lenA + lenB + |medA - medB|. O(3^12 + 2^12 * 12 * 31 * log 500).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
