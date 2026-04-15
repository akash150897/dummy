# Code Review Agent — Detailed Report

**Generated:** 2026-04-15 11:25:03
**Language:** typescript
**Framework:** nextjs
**Files scanned:** 16
**Rules applied:** 33

## Quick Summary

| Severity | Count | Action Required |
|----------|-------|-----------------|
| 🔴 Error | 0 | Must fix before commit |
| 🟡 Warning | 18 | Should fix for quality |
| 🔵 Info | 1 | Optional improvements |
| **Total** | **19** | |

## 📊 Code Duplication

| Metric | Value |
|--------|-------|
| Duplication Percentage | **0.0%** |
| Duplicated Lines | 0 |
| Total Code Lines | 1136 |
| Status | ✅ Within threshold |

---

## 🟡 Warnings (Should Fix)

These won't block your commit but indicate quality issues.

### 1. [JS010] String 'Web Development' is duplicated 3 times. Extract to a named constant.

- **File:** `D:/dummy/dummy/app/portfolio/page.tsx`
- **Location:** Line 7
- **Code:**
  ```
  category: 'Web Development',
  ```
- **Issue:** String 'Web Development' is duplicated 3 times. Extract to a named constant.
- **Suggestion:** Define: const MY_CONSTANT = 'value'; and import where needed.

### 2. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/about/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 3. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/contact/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 4. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/faq/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 5. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/how-we-work/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 6. [CROSS002] No test file found for 'layout.tsx'. Expected one of: layout.test.tsx, layout.spec.tsx, layout.test.

- **File:** `D:/dummy/dummy/app/layout.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'layout.tsx'. Expected one of: layout.test.tsx, layout.spec.tsx, layout.test.js
- **Suggestion:** Create a test file, e.g. tests/layout.test.tsx

### 7. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 8. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/portfolio/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 9. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/services/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 10. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/testimonials/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 11. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/who-are-we/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 12. [CROSS002] No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js

- **File:** `D:/dummy/dummy/app/why-us/page.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'page.tsx'. Expected one of: page.test.tsx, page.spec.tsx, page.test.js
- **Suggestion:** Create a test file, e.g. tests/page.test.tsx

### 13. [CROSS002] No test file found for 'Footer.tsx'. Expected one of: Footer.test.tsx, Footer.spec.tsx, Footer.test.

- **File:** `D:/dummy/dummy/components/Footer.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'Footer.tsx'. Expected one of: Footer.test.tsx, Footer.spec.tsx, Footer.test.js
- **Suggestion:** Create a test file, e.g. tests/Footer.test.tsx

### 14. [CROSS002] No test file found for 'Navbar.tsx'. Expected one of: Navbar.test.tsx, Navbar.spec.tsx, Navbar.test.

- **File:** `D:/dummy/dummy/components/Navbar.tsx`
- **Location:** File-level
- **Issue:** No test file found for 'Navbar.tsx'. Expected one of: Navbar.test.tsx, Navbar.spec.tsx, Navbar.test.js
- **Suggestion:** Create a test file, e.g. tests/Navbar.test.tsx

### 15. [CROSS002] No test file found for 'next.config.js'. Expected one of: next.config.test.js, next.config.spec.js, 

- **File:** `D:/dummy/dummy/next.config.js`
- **Location:** File-level
- **Issue:** No test file found for 'next.config.js'. Expected one of: next.config.test.js, next.config.spec.js, next.config.test.js
- **Suggestion:** Create a test file, e.g. tests/next.config.test.js

### 16. [CROSS002] No test file found for 'postcss.config.js'. Expected one of: postcss.config.test.js, postcss.config.

- **File:** `D:/dummy/dummy/postcss.config.js`
- **Location:** File-level
- **Issue:** No test file found for 'postcss.config.js'. Expected one of: postcss.config.test.js, postcss.config.spec.js, postcss.config.test.js
- **Suggestion:** Create a test file, e.g. tests/postcss.config.test.js

### 17. [CROSS002] No test file found for 'tailwind.config.ts'. Expected one of: tailwind.config.test.ts, tailwind.conf

- **File:** `D:/dummy/dummy/tailwind.config.ts`
- **Location:** File-level
- **Issue:** No test file found for 'tailwind.config.ts'. Expected one of: tailwind.config.test.ts, tailwind.config.spec.ts, tailwind.config.test.js
- **Suggestion:** Create a test file, e.g. tests/tailwind.config.test.ts

### 18. [ARCH003] '.env' is in .gitignore but no .env.example file exists for onboarding.

- **File:** `.env.example`
- **Location:** File-level
- **Issue:** '.env' is in .gitignore but no .env.example file exists for onboarding.
- **Suggestion:** Create .env.example with placeholder values so new developers know which env vars to set.

---

## 🔵 Suggestions (Optional)

1. **[ARCH004]** `D:\dummy\dummy` File-level — Framework 'nextjs' structure: missing src. Next.js projects should follow: app/ (page.tsx, layout.tsx), src/components/,

---

## How to Suppress Violations

Add an inline comment to suppress a specific line:
```python
eval('some_code')  # noqa
eval('some_code')  # cra-ignore
```
```javascript
console.log('debug'); // noqa
console.log('debug'); // cra-ignore
```

---
*Generated by Code Review Agent*