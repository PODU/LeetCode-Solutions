# 3976. Maximum Subarray Sum After Multiplier

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/

## Problem

value = sum(S) + delta(T) where T = op-subarray intersect sum-subarray is contiguous (possibly empty; empty needs S != whole array so the op can go elsewhere). Three-phase Kadane (before-T / in-T / after-T) for each of the two transforms; plain Kadane restricted to proper subarrays via the two windows that drop an endpoint. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
