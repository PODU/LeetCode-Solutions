# 3729. Count Distinct Subarrays Divisible by K in Sorted Array

**Difficulty:** Hard
**Topics:** Array, Hash Table, Prefix Sum
**Link:** https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/

## Problem

Sorted array: multi-run windows (spanning >= 2 value runs) are unique as sequences; only single-run windows repeat (run of length c has c distinct lengths). Answer = (#windows with sum % k == 0 by position, via prefix residue counts) - (#single-run windows by position with sum % k == 0) + (#distinct single-run lengths with L*v % k == 0). For a run of value v, valid L are multiples of g = k / gcd(v % k, k). O(n) overall.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
