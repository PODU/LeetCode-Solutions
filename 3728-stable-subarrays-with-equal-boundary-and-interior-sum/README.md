# 3728. Stable Subarrays With Equal Boundary and Interior Sum

**Difficulty:** Medium
**Topics:** Array, Hash Table, Prefix Sum
**Link:** https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

## Problem

Need cap[l]==cap[r]==sum(l+1..r-1). With prefix P: cap[l]==cap[r]==v and P[l] == P[r] - 2v. Sweep r counting earlier l (l <= r-2) in a map keyed by "v,P[l]". O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
