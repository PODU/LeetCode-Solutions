# 3920. Maximize Fixed Points After Deletions

**Difficulty:** Hard
**Topics:** Array, Binary Search, Sorting
**Link:** https://leetcode.com/problems/maximize-fixed-points-after-deletions/

## Problem

Chosen fixed elements need nums strictly increasing, d = i - nums[i] non-decreasing and >= 0 (index order is then implied). Sort by (nums asc, d desc) and take the longest non-decreasing subsequence of d via patience (upper bound). O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
