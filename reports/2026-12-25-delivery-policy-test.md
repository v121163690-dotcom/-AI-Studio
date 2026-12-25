# 2026-12-25 Private delivery policy verification

Source blob: deeeb7a01b3b6f387740181a0d383c5d8839f25c

Fetched repository module and compared full text (ignoring outer whitespace) to the exact transcription. Executed identical authorize function in JavaScript isolate, not Node module import. Ten original cases plus three boundary cases. Synthetic data only.

[
  {
    "name": "valid",
    "expected": true,
    "actual": true
  },
  {
    "name": "wrong token",
    "expected": false,
    "actual": false
  },
  {
    "name": "expired",
    "expected": false,
    "actual": false
  },
  {
    "name": "deleted",
    "expected": false,
    "actual": false
  },
  {
    "name": "pending",
    "expected": false,
    "actual": false
  },
  {
    "name": "wrong action",
    "expected": false,
    "actual": false
  },
  {
    "name": "missing record",
    "expected": false,
    "actual": false
  },
  {
    "name": "invalid time",
    "expected": false,
    "actual": false
  },
  {
    "name": "malformed token",
    "expected": false,
    "actual": false
  },
  {
    "name": "missing expiry",
    "expected": false,
    "actual": false
  },
  {
    "name": "one tick before expiry",
    "expected": true,
    "actual": true
  },
  {
    "name": "missing deleted flag",
    "expected": false,
    "actual": false
  },
  {
    "name": "other order digest",
    "expected": false,
    "actual": false
  }
]

Not a production security audit: token generation, server clock, order binding, private storage, revocation and HTTP integration remain untested. No real orders or payments. No new paid services.

Tax check: https://www.etax.nat.gov.tw/etwmain/tax-info/network-transaction-taxtation-area/seller/notice (updated 2026-09-15): online-only sellers may qualify for temporary tax registration exemption below threshold; services NT$50,000/month, goods NT$100,000/month. Income reporting remains required. Classification and other business obligations still need confirmation. No launch authorization.