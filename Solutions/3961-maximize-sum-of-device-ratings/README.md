# 3961. Maximize Sum of Device Ratings

**Difficulty:** Medium
**Topics:** 
**Link:** https://leetcode.com/problems/maximize-sum-of-device-ratings/

## Problem

Receiving never raises a rating; shedding the min unit lifts a multi-unit device to its second-min (single-unit devices never shed). All shed units land on one absorber whose rating collapses to the global min. Best contribution c_i = secondMin (n>=2) else min. If the global-min device b has n>=2 it may shed too (absorber = any other device), so the absorber is the device with the smallest c_i; otherwise b itself absorbs for free. Answer = sum(c) - drop + minAll, drop = n_b>=2 ? min(c) : c_b. O(total).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
