# QA Test Checklist - Query Builder

## Test Execution Guide

**Test Date:** _______________  
**Tester:** _______________  
**Environment:** _______________  
**Browser:** _______________  
**Version:** _______________

---

## ✅ Pre-Test Setup

- [ ] Application is running at http://localhost:3000
- [ ] Browser console is open (F12)
- [ ] No console errors present
- [ ] All dependencies installed

---

## 🔒 Security Testing

### XSS Prevention
- [ ] **Test 1:** Enter `<script>alert('XSS')</script>` in filter name field
  - **Expected:** Filter name should be sanitized/rejected
  - **Status:** ⬜ Pass / ⬜ Fail
  
- [ ] **Test 2:** Enter `<img src=x onerror=alert(1)>` in filter name
  - **Expected:** Should be sanitized
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 3:** Check SQL preview with malicious query
  - **Expected:** HTML should be escaped in preview
  - **Status:** ⬜ Pass / ⬜ Fail

### SQL Injection Prevention
- [ ] **Test 4:** Enter `'; DROP TABLE users; --` in value field
  - **Expected:** Single quotes should be escaped (doubled)
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 5:** Enter `' OR '1'='1` in value field
  - **Expected:** Should be properly escaped
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 6:** Check generated SQL contains escaped quotes
  - **Expected:** `'` becomes `''` in SQL
  - **Status:** ⬜ Pass / ⬜ Fail

---

## ⌨️ Keyboard Accessibility Testing

### Basic Navigation
- [ ] **Test 7:** Tab through all interactive elements
  - **Expected:** All buttons, inputs, dropdowns receive focus
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 8:** Verify focus indicators are visible
  - **Expected:** Blue outline/border on focused elements
  - **Status:** ⬜ Pass / ⬜ Fail

### Table Row Navigation
- [ ] **Test 9:** Use Arrow Down to navigate table rows
  - **Expected:** Focus moves to next row
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 10:** Use Arrow Up to navigate table rows
  - **Expected:** Focus moves to previous row
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 11:** Press Space on focused row
  - **Expected:** Row is selected/deselected
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 12:** Press Enter on focused row
  - **Expected:** First input in row receives focus
  - **Status:** ⬜ Pass / ⬜ Fail

### Keyboard Shortcuts
- [ ] **Test 13:** Press Ctrl/Cmd + A
  - **Expected:** New condition is added
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 14:** Select rows, press Ctrl/Cmd + C
  - **Expected:** Rows are copied
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 15:** Select rows, press Ctrl/Cmd + G
  - **Expected:** Rows are grouped
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 16:** Select rows, press Delete/Backspace
  - **Expected:** Selected rows are deleted
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 17:** Press Escape when clipboard has copied rows
  - **Expected:** Copy operation is cancelled
  - **Status:** ⬜ Pass / ⬜ Fail

### Skip Links
- [ ] **Test 18:** Press Tab on page load
  - **Expected:** Skip links appear
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 19:** Activate "Skip to toolbar" link
  - **Expected:** Focus moves to toolbar
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 20:** Activate "Skip to conditions table" link
  - **Expected:** Focus moves to table
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 🎯 Functional Testing

### Condition Management
- [ ] **Test 21:** Click "Add Condition" button
  - **Expected:** New empty row appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 22:** Select Object from dropdown
  - **Expected:** Field dropdown populates
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 23:** Select Field from dropdown
  - **Expected:** Operator dropdown shows appropriate operators
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 24:** Select Operator
  - **Expected:** Value input shows appropriate input type
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 25:** Fill in all required fields
  - **Expected:** Row checkbox becomes enabled
  - **Status:** ⬜ Pass / ⬜ Fail

### Copy/Paste Operations
- [ ] **Test 26:** Select multiple rows, click Copy
  - **Expected:** Notification shows "Copied X rows"
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 27:** Hover over paste area
  - **Expected:** "Paste Here" button appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 28:** Click Paste button
  - **Expected:** Copied rows are pasted at location
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 29:** Paste when would exceed MAX_CONDITIONS
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

### Grouping Operations
- [ ] **Test 30:** Select 2+ rows, click Group
  - **Expected:** Rows are grouped with parentheses
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 31:** Try to group overlapping groups
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 32:** Select grouped rows, click Ungroup
  - **Expected:** Group is removed
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 33:** Create deeply nested groups (10+ levels)
  - **Expected:** Error message appears at limit
  - **Status:** ⬜ Pass / ⬜ Fail

### SQL Generation
- [ ] **Test 34:** Create simple condition, check SQL preview
  - **Expected:** Valid SQL is generated
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 35:** Add multiple conditions
  - **Expected:** SQL includes all conditions with AND/OR
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 36:** Create groups, check SQL
  - **Expected:** SQL includes parentheses correctly
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 37:** Use IN operator with array values
  - **Expected:** SQL includes comma-separated values
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 38:** Use CONTAINS operator
  - **Expected:** SQL uses LIKE with % wildcards
  - **Status:** ⬜ Pass / ⬜ Fail

### Save/Run Operations
- [ ] **Test 39:** Click Save without filter name
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 40:** Enter filter name with invalid characters (<, >, ")
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 41:** Enter valid filter name and click Save
  - **Expected:** Save succeeds (check console log)
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 42:** Click Run with valid query
  - **Expected:** Run succeeds (check console log)
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 🚀 Performance Testing

### Input Validation Limits
- [ ] **Test 43:** Enter 10,001 characters in value field
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 44:** Select 1,001 items in dropdown
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 45:** Enter 256 characters in filter name
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 46:** Try to add 101st condition
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 47:** Try to create 201st group
  - **Expected:** Error message appears
  - **Status:** ⬜ Pass / ⬜ Fail

### Large Dataset Handling
- [ ] **Test 48:** Create query with 100 conditions
  - **Expected:** Application remains responsive
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 49:** Generate SQL with 100 conditions
  - **Expected:** SQL generates quickly (< 1 second)
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 50:** Create complex nested groups
  - **Expected:** Application remains responsive
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 🎨 UI/UX Testing

### Visual Elements
- [ ] **Test 51:** Verify all icons display correctly
  - **Expected:** No broken/missing icons
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 52:** Check tooltips appear on hover
  - **Expected:** Tooltips show descriptive text
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 53:** Verify color scheme is consistent
  - **Expected:** Blue theme throughout
  - **Status:** ⬜ Pass / ⬜ Fail

### Error Handling
- [ ] **Test 54:** Trigger various error conditions
  - **Expected:** Error messages appear and are clear
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 55:** Check error messages auto-dismiss
  - **Expected:** Errors clear after timeout
  - **Status:** ⬜ Pass / ⬜ Fail

### Notifications
- [ ] **Test 56:** Copy rows, verify notification
  - **Expected:** "Copied X rows" appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 57:** Cancel copy, verify notification
  - **Expected:** "Copy cancelled" appears
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 🔍 Edge Cases

### Empty States
- [ ] **Test 58:** Start with empty query builder
  - **Expected:** One empty row appears
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 59:** Delete all conditions
  - **Expected:** New empty row appears
  - **Status:** ⬜ Pass / ⬜ Fail

### Invalid Inputs
- [ ] **Test 60:** Select object but no field
  - **Expected:** Row remains incomplete
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 61:** Select field but no operator
  - **Expected:** Row remains incomplete
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 62:** Select operator but no value
  - **Expected:** Row remains incomplete
  - **Status:** ⬜ Pass / ⬜ Fail

### Rapid Actions
- [ ] **Test 63:** Rapidly add multiple conditions
  - **Expected:** All conditions appear correctly
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 64:** Rapidly select/deselect rows
  - **Expected:** Selection state updates correctly
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 🌐 Cross-Browser Testing

- [ ] **Test 65:** Test in Chrome
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 66:** Test in Firefox
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 67:** Test in Edge
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 68:** Test in Safari (if available)
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 📱 Responsive Testing

- [ ] **Test 69:** Test on desktop (1920x1080)
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 70:** Test on tablet (768x1024)
  - **Status:** ⬜ Pass / ⬜ Fail

- [ ] **Test 71:** Test on mobile (375x667)
  - **Status:** ⬜ Pass / ⬜ Fail

---

## 📊 Test Summary

**Total Tests:** 71  
**Passed:** _____  
**Failed:** _____  
**Blocked:** _____  

### Critical Issues Found:
1. _______________________________________
2. _______________________________________
3. _______________________________________

### Minor Issues Found:
1. _______________________________________
2. _______________________________________
3. _______________________________________

### Notes:
_______________________________________
_______________________________________
_______________________________________

---

**Test Completed By:** _______________  
**Date:** _______________  
**Sign-off:** _______________

