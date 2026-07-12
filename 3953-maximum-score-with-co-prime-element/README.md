# 3953. Maximum Score with Co-Prime Element

**Difficulty:** Hard
**Topics:** Array, Hash Table, Math, Combinatorics, Enumeration, Number Theory
**Link:** https://leetcode.com/problems/maximum-score-with-co-prime-element/

## Problem

cnt(v) = #elements sharing a prime with v, via Mobius over squarefree divisors of rad(v) with divisor-multiplicity counts. Either keep nums[i] (cost = cnt(nums[i]) minus itself) or write v <= maxVal into a chosen element (cost 1 + max(0, cnt(v) - 1), picking a clashing element to overwrite). O(V log V + V * 2^omega).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
