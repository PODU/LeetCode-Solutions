# 3984. Divisible Game

**Difficulty:** Medium
**Topics:** Array, Math, Enumeration
**Link:** https://leetcode.com/problems/divisible-game/

## Problem

For fixed k best (l,r) is Kadane on a_i = k|nums[i] ? v : -v. Enumerate distinct divisors > 1 of all values (sqrt each); non-divisor k gives -min(nums) via smallest missing k. Answer bestDiff * bestK mod 1e9+7. O(n sqrt V + D n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
