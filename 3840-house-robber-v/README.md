# 3840. House Robber V

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/house-robber-v/

## Problem

rob[i] = nums[i] + max(skip[i-1], colors differ ? rob[i-1] : -inf); skip[i] = max of previous states. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
