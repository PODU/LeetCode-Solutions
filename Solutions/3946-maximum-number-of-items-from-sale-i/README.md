# 3946. Maximum Number of Items From Sale I

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Greedy
**Link:** https://leetcode.com/problems/maximum-number-of-items-from-sale-i/

## Problem

Buying >=1 copy of type i is worth 1 + div_i (free copies to all multiples). 0/1 knapsack over budget with value 1+div_i, then spend leftover on copies of the globally cheapest item at value 1 each. O(n*budget + F log F).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
