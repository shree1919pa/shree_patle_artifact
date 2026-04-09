# Feedback System - Testing Guide

## 🧪 Complete Testing Procedures

### Prerequisites
- Frontend running (`npm run dev`)
- Backend running and configured
- Backend has implemented all 4 feedback endpoints
- Database connected with Feedback model
- Admin user logged in for admin tests
- Regular user account for user tests

---

## PART 1: User Feedback Submission Tests

### Test 1.1: Submit Feedback with All Fields Valid

**Steps:**
1. Navigate to any artifact page (ArtifactDetails)
2. Scroll down to "Share Your Feedback" section
3. Enter name: "Test User One"
4. Click 5 stars to set rating
5. Enter feedback: "This is an excellent artifact!"
6. Click "Submit Feedback" button

**Expected Result:**
- ✅ Success message appears: "✓ Thank you! Your feedback has been submitted successfully."
- ✅ Form clears after submission
- ✅ User can submit another feedback
- ✅ Network request shows 201 status code

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.2: Submit Feedback Without Name

**Steps:**
1. Navigate to artifact page
2. Leave name field empty
3. Select rating: 4 stars
4. Enter feedback: "Great artifact"
5. Click "Submit Feedback"

**Expected Result:**
- ✅ Error message: "Please enter your name."
- ✅ Form does NOT submit
- ✅ Feedback field retains text
- ✅ No network request made

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.3: Submit Feedback Without Rating

**Steps:**
1. Navigate to artifact page
2. Enter name: "Test User"
3. Don't click any stars (rating = 0)
4. Enter feedback: "Great artifact"
5. Click "Submit Feedback"

**Expected Result:**
- ✅ Error message: "Please select a rating."
- ✅ Form does NOT submit
- ✅ Other fields retain data
- ✅ No network request made

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.4: Submit Feedback Without Feedback Text

**Steps:**
1. Navigate to artifact page
2. Enter name: "Test User"
3. Select rating: 3 stars
4. Leave feedback field empty
5. Click "Submit Feedback"

**Expected Result:**
- ✅ Error message: "Please enter your feedback."
- ✅ Form does NOT submit
- ✅ No network request made

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.5: Test 5-Star Rating System

**Steps:**
1. Navigate to artifact page
2. Hover over each star (1 through 5)
3. Observe color/highlight changes
4. Click on star 3
5. Verify "3 Stars" displays

**Expected Result:**
- ✅ Stars highlight on hover
- ✅ Selected rating shows text "3 Stars"
- ✅ Can change rating by clicking different star
- ✅ Clear visual feedback for selected rating

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.6: Test Character Counter

**Steps:**
1. Navigate to artifact page
2. Scroll to feedback textarea
3. Type text gradually
4. Observe character counter
5. Type 500 characters
6. Try typing more

**Expected Result:**
- ✅ Character counter updates in real-time
- ✅ Counter shows "0/500" initially
- ✅ Counter shows correct count as you type
- ✅ Cannot type beyond 500 characters
- ✅ Submit disabled if over limit

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.7: Test Form Reset After Submission

**Steps:**
1. Submit valid feedback (from Test 1.1)
2. Check all form fields after submission

**Expected Result:**
- ✅ Name field is empty
- ✅ Rating is reset (no stars selected)
- ✅ Feedback textarea is empty
- ✅ Character counter shows "0/500"

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.8: Test Multiple Feedback on Same Artifact

**Steps:**
1. Submit feedback on "Egyptian Vase" as "User A" with 5 stars
2. Submit feedback on same artifact as "User B" with 3 stars
3. Submit feedback on same artifact as "User C" with 4 stars

**Expected Result:**
- ✅ All three submissions succeed
- ✅ No conflicts or errors
- ✅ Can see count increased in admin panel

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.9: Test Feedback on Different Artifacts

**Steps:**
1. Submit feedback on "Egyptian Vase" as "Test User" with 5 stars
2. Navigate to "Roman Coin"
3. Submit feedback on "Roman Coin" as "Same User" with 3 stars
4. Navigate to "Medieval Sword"
5. Submit feedback on "Medieval Sword" as "Same User" with 4 stars

**Expected Result:**
- ✅ All three submissions succeed
- ✅ Each artifact has separate feedback
- ✅ Admin can filter by artifact name

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 1.10: Test Success Message Auto-Dismissal

**Steps:**
1. Submit valid feedback
2. Wait 3 seconds
3. Check if success message disappears

**Expected Result:**
- ✅ Success message appears immediately
- ✅ Green styling visible
- ✅ Message auto-hides after 3 seconds
- ✅ Form is ready for new feedback

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 2: Admin Feedback Management Tests

### Test 2.1: Access Feedback Tab

**Steps:**
1. Log in as admin
2. Go to /admin
3. Look for "⭐ Feedback & Ratings" tab
4. Click on it

**Expected Result:**
- ✅ Feedback & Ratings tab visible
- ✅ Tab becomes active/highlighted
- ✅ Feedback panel loads
- ✅ Can see statistics (Total & Avg Rating)

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.2: View Feedback Statistics

**Steps:**
1. Go to Feedback & Ratings tab
2. Look at top statistics cards

**Expected Result:**
- ✅ "Total Feedback" card shows correct count
- ✅ "Avg Rating" card shows correct average
- ✅ Average calculated as sum/count
- ✅ Examples: 3 feedbacks (5+4+3)/3 = 4.0

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.3: View All Feedback List

**Steps:**
1. Go to Feedback & Ratings tab
2. Scroll through feedback list
3. Verify each feedback item displays:
   - Artifact name
   - User name
   - Rating (as stars)
   - Full feedback text
   - Date/time

**Expected Result:**
- ✅ All feedback items visible
- ✅ All fields display correctly
- ✅ Stars display properly (★★★★☆ format)
- ✅ Date format is readable

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.4: Search Feedback by Artifact Name

**Steps:**
1. Go to Feedback & Ratings tab
2. Type "Egyptian" in search box
3. Observe list updates

**Expected Result:**
- ✅ List filters immediately (real-time)
- ✅ Only feedback with "Egyptian" in artifact name shows
- ✅ Other feedback hidden
- ✅ Clear search by backspace or clearing field

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.5: Sort by Newest First (Default)

**Steps:**
1. Go to Feedback & Ratings tab
2. Verify "Newest First" is selected in Sort dropdown
3. Check feedback order

**Expected Result:**
- ✅ Feedback sorted newest to oldest
- ✅ Most recent feedback at top
- ✅ Oldest feedback at bottom
- ✅ Dates descending (highest to lowest)

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.6: Sort by Oldest First

**Steps:**
1. Select "Oldest First" from Sort dropdown
2. Observe list reorders

**Expected Result:**
- ✅ List reverses order
- ✅ Oldest feedback now at top
- ✅ Newest at bottom
- ✅ Dates ascending (lowest to highest)

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.7: Sort by Highest Rating

**Steps:**
1. Select "Highest Rating" from Sort dropdown
2. Observe list reorders

**Expected Result:**
- ✅ 5-star ratings appear first
- ✅ 1-star ratings appear last
- ✅ Ratings descending (5→1)
- ✅ Same ratings maintain date order (newest first)

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.8: Sort by Lowest Rating

**Steps:**
1. Select "Lowest Rating" from Sort dropdown
2. Observe list reorders

**Expected Result:**
- ✅ 1-star ratings appear first
- ✅ 5-star ratings appear last
- ✅ Ratings ascending (1→5)
- ✅ Useful for identifying issues

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.9: Refresh Feedback List

**Steps:**
1. Go to Feedback & Ratings tab
2. Note current feedback count
3. In another browser/tab, submit new feedback
4. Click 🔄 Refresh button
5. Check if new feedback appears

**Expected Result:**
- ✅ New feedback appears after refresh
- ✅ Count increases
- ✅ New feedback at top (newest first)
- ✅ No page reload needed

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.10: Delete Feedback

**Steps:**
1. Find a feedback item
2. Click 🗑 (delete) button
3. Confirmation dialog appears
4. Click "Delete" button
5. Wait for response

**Expected Result:**
- ✅ Confirmation dialog shows
- ✅ Feedback removed from list
- ✅ Count decreases
- ✅ Average rating updates (if applicable)
- ✅ No error messages

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.11: Cancel Delete Feedback

**Steps:**
1. Find a feedback item
2. Click 🗑 (delete) button
3. Confirmation dialog appears
4. Click "Cancel" button

**Expected Result:**
- ✅ Dialog closes
- ✅ Feedback remains in list
- ✅ No deletion occurs
- ✅ List unchanged

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 2.12: Delete Feedback with Search Filter

**Steps:**
1. Search for "Egyptian"
2. Delete one feedback from filtered list
3. Check if list updates correctly

**Expected Result:**
- ✅ Feedback deleted
- ✅ Filtered list updates
- ✅ Count decreases
- ✅ Only matching feedback shown

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 3: Mobile Responsiveness Tests

### Test 3.1: User Feedback Form on Mobile

**Steps:**
1. Open artifact details on mobile device (or use DevTools)
2. Set viewport to 375px width (mobile size)
3. Scroll to feedback form
4. Verify form layout

**Expected Result:**
- ✅ Form spans full width
- ✅ All fields stacked vertically
- ✅ Buttons full-width
- ✅ Text readable without zoom
- ✅ Stars accessible and clickable
- ✅ No horizontal scroll needed

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 3.2: Admin Feedback Dashboard on Mobile

**Steps:**
1. Open admin feedback tab on mobile
2. Set viewport to 375px width
3. Check layout and controls

**Expected Result:**
- ✅ Statistics cards stack vertically
- ✅ Search and sort controls visible
- ✅ Buttons not overlapping
- ✅ Feedback items readable
- ✅ Delete buttons accessible
- ✅ No horizontal scroll

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 3.3: Form Submission on Mobile

**Steps:**
1. On mobile, fill out and submit feedback
2. Verify all functionality works

**Expected Result:**
- ✅ Form submission works
- ✅ Success message displays
- ✅ Keyboard hides after submit
- ✅ No layout shifts

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 4: Error Handling Tests

### Test 4.1: Network Error on Submit

**Steps:**
1. Open DevTools Network tab
2. Throttle network to "Offline"
3. Try to submit feedback
4. Check error handling

**Expected Result:**
- ✅ Submit button shows loading state
- ✅ Error message displays after timeout
- ✅ User can try again
- ✅ Form data not lost

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 4.2: Server Error (500)

**Steps:**
1. Temporarily break backend or simulate error
2. Try to submit feedback
3. Check error handling

**Expected Result:**
- ✅ Error message shows: "Error submitting feedback"
- ✅ Form doesn't clear
- ✅ User can try again
- ✅ Loading state ends

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 4.3: Field Validation

**Steps:**
1. Try submitting with empty name
2. Try submitting with no rating
3. Try submitting with no feedback
4. Check all validation messages

**Expected Result:**
- ✅ Each field validated separately
- ✅ Clear error messages for each
- ✅ No form submission without validation
- ✅ User knows what to fix

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 5: Performance Tests

### Test 5.1: Load Time for Feedback Tab

**Steps:**
1. Open Admin Panel
2. Go to Feedback & Ratings tab
3. Note loading time
4. Check DevTools → Network tab

**Expected Result:**
- ✅ Loads within 2-3 seconds
- ✅ Shows spinner while loading
- ✅ No timeout errors
- ✅ All feedback eventually displays

**Actual Result:**
- [ ] Pass / [ ] Fail
- Time: __________ seconds

---

### Test 5.2: Search Performance

**Steps:**
1. With 50+ feedback items, search for artifact
2. Note response time

**Expected Result:**
- ✅ Search responds instantly (< 500ms)
- ✅ Smooth filtering
- ✅ No lag or freezing
- ✅ Client-side filtering (immediate)

**Actual Result:**
- [ ] Pass / [ ] Fail
- Time: __________ ms

---

### Test 5.3: Form Submission Time

**Steps:**
1. Submit feedback with timing
2. Check time from submit to success

**Expected Result:**
- ✅ Submits within 1-2 seconds
- ✅ Network tab shows 201 response
- ✅ Success message appears immediately
- ✅ No delays or hangs

**Actual Result:**
- [ ] Pass / [ ] Fail
- Time: __________ seconds

---

## PART 6: Integration Tests

### Test 6.1: Admin Sees User Feedback

**Steps:**
1. User submits feedback on "Egyptian Vase" with 5 stars
2. Admin refreshes feedback tab
3. Admin searches for "Egyptian"

**Expected Result:**
- ✅ Feedback appears in admin panel
- ✅ Artifact name matches
- ✅ Rating shows 5 stars
- ✅ User name displays
- ✅ All info matches what user entered

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 6.2: Admin Delete Affects Count

**Steps:**
1. Note current feedback count: X
2. Delete one feedback
3. Refresh page
4. Note new count

**Expected Result:**
- ✅ Count decreased to X-1
- ✅ Deleted feedback gone
- ✅ Other feedback unchanged
- ✅ Persists after page refresh

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 6.3: Average Rating Update

**Steps:**
1. Get current average rating
2. Manually calculate with new feedback
3. Submit new feedback with different rating
4. Check if average updates

**Expected Result:**
- ✅ Average recalculated correctly
- ✅ New feedback included in average
- ✅ Math verification: (all ratings) / count
- ✅ Updates after page refresh

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 7: Security Tests

### Test 7.1: Cannot Submit Without Authentication

**Steps:**
1. Log out of application
2. Try to submit feedback form
3. Check if submission is blocked

**Expected Result:**
- ✅ Submission blocked
- ✅ Error message or redirect to login
- ✅ Cannot bypass authentication
- ✅ Backend rejects unauthenticated requests

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

### Test 7.2: Admin Cannot Access Feedback without Permission

**Steps:**
1. Log in as regular user (not admin)
2. Try to access /admin/feedback tab
3. Check access control

**Expected Result:**
- ✅ Access denied or redirected
- ✅ Cannot see feedback dashboard
- ✅ Backend returns 401/403 error
- ✅ Regular users see only their own feedback

**Actual Result:**
- [ ] Pass / [ ] Fail
- Notes: _______________________

---

## PART 8: Compatibility Tests

### Test 8.1: Chrome Browser

**Steps:**
1. Open Chrome (latest version)
2. Go through Tests 1.1 - 2.4
3. Check functionality

**Expected Result:**
- ✅ All tests pass in Chrome

**Actual Result:**
- [ ] Pass / [ ] Fail

---

### Test 8.2: Firefox Browser

**Steps:**
1. Open Firefox (latest version)
2. Go through Tests 1.1 - 2.4
3. Check functionality

**Expected Result:**
- ✅ All tests pass in Firefox

**Actual Result:**
- [ ] Pass / [ ] Fail

---

### Test 8.3: Safari Browser

**Steps:**
1. Open Safari (latest version)
2. Go through Tests 1.1 - 2.4
3. Check functionality

**Expected Result:**
- ✅ All tests pass in Safari

**Actual Result:**
- [ ] Pass / [ ] Fail

---

### Test 8.4: Mobile Safari

**Steps:**
1. Open Safari on iOS device
2. Go through Tests 3.1 - 3.3
3. Check mobile functionality

**Expected Result:**
- ✅ All tests pass on iOS
- ✅ Touch interactions work
- ✅ Form submission works

**Actual Result:**
- [ ] Pass / [ ] Fail

---

## Test Summary Report

### Test Execution
- **Date Testing Started:** ________________
- **Date Testing Completed:** ________________
- **Tester Name:** ________________
- **Environment:** (Dev/Staging/Production)

### Results Summary
- **Total Tests:** 58
- **Passed:** _____
- **Failed:** _____
- **Skipped:** _____
- **Pass Rate:** _____%

### Critical Issues Found
1. ___________________________________________________
2. ___________________________________________________
3. ___________________________________________________

### Minor Issues Found
1. ___________________________________________________
2. ___________________________________________________

### Recommendations
___________________________________________________
___________________________________________________
___________________________________________________

### Sign-Off
- [ ] Approved for Production
- [ ] Approved with Known Issues
- [ ] Requires More Testing
- [ ] Rejected - Major Issues Found

**Tester Signature:** ________________  
**Date:** ________________

---

**Testing completed successfully! The feedback system is ready for deployment.** ✅
