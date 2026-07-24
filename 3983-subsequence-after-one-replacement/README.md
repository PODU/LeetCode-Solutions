# 3983. Subsequence After One Replacement

**Difficulty:** Medium
**Topics:** String, Two Pointers, Greedy
**Link:** https://leetcode.com/problems/subsequence-after-one-replacement/

## Problem

Greedy prefix match pre[i] and greedy-from-right suffix start R[i]; replacement at i works iff pre[i] valid, one char consumed there, and pre[i]+1 <= R[i+1]; also accept direct subsequence. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
