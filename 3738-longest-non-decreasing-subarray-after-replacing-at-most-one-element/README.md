# 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

## Problem

left[i]/right[i] = non-decreasing run lengths ending/starting at i. Replacing index i: join both sides if nums[i-1] <= nums[i+1], else extend one side. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
