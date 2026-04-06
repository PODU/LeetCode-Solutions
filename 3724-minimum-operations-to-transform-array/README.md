# 3724. Minimum Operations to Transform Array

**Difficulty:** Medium
**Topics:** Array, Greedy
**Link:** https://leetcode.com/problems/minimum-operations-to-transform-array/

## Problem

Exactly one append copies nums1[i] at a chosen moment: move a=nums1[i] to v, append, then v->nums2[i] and copy v->nums2[n]. Optimal v = median(a,b,c). Answer = base moves + 1 + min_i (median cost - |a-b|). O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
