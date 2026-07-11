# 3952. Maximum Total Value of Covered Indices

**Difficulty:** Medium
**Topics:** Array, String, Dynamic Programming, Greedy
**Link:** https://leetcode.com/problems/maximum-total-value-of-covered-indices/

## Problem

Each token stays or shifts one left (once). Distinct covered indices only count once, so only injective assignments matter; within a maximal run of tokens [a..b], injectivity forces a shifted prefix -> covered set is [a-1..b] minus any one index (or [a..b] fixed when a == 0). Values are positive, so per run take sum[a-1..b] - min. Runs are independent. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
