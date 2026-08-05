# 3900. Longest Balanced Substring After One Swap

**Difficulty:** Medium
**Topics:** Hash Table, String, Prefix Sum
**Link:** https://leetcode.com/problems/longest-balanced-substring-after-one-swap/

## Problem

A useful swap moves one 1 out / one 0 in (or vice versa), so answer = max over prefix-diff windows with sum 0, or sum +-2 where the needed opposite character exists outside. Feasibility is monotone in l, so keep occurrence lists per prefix value and binary search the first feasible l. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
