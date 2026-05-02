# 3785. Minimum Swaps to Avoid Forbidden Values

**Difficulty:** Hard
**Topics:** Array, Hash Table, Greedy, Counting
**Link:** https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/

## Problem

Bad index: nums[i] == forbidden[i] (call its value v). One swap fixes two bads of different values; a leftover bad needs a good partner j with nums[j] != v and forbidden[j] != v. Answer = max(ceil(k/2), M) with M = largest same-value bad group, if enough partners exist. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
