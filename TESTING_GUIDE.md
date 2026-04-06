# 🧪 Testing Guide

> **⚡ AI Generated Task Management System**

This guide walks you through testing all features of the application.

## 🎯 Pre-Test Checklist

- [ ] Backend running on port 5000 (`npm start`)
- [ ] Frontend running on port 3000 (`npm run client`)
- [ ] Browser open to http://localhost:3000
- [ ] No errors in console

---

## 📋 Test Scenarios

### Test 1: Admin Login

**Objective**: Verify admin login functionality

**Steps**:

1. Click "Admin Portal" button
2. Enter Email: `admin@task.com`
3. Enter Password: `admin123`
4. Click "Login" button

**Expected Result**:

- ✅ Login successful
- ✅ Admin Dashboard displays
- ✅ "Member Registrations" tab visible
- ✅ Logout button appears in header

**What to Check**:

- No error messages
- Page loads properly
- All tabs accessible

---

### Test 2: View Employee Registrations (Admin)

**Objective**: Verify admin can see pending employee approvals

**Steps**:

1. Logged in as Admin
2. Ensure on "Employee Registrations" tab
3. Observe the employee list

**Expected Result**:

- ✅ Table displays with columns: Name, Email, Status, Registered Date, Actions
- ✅ Shows pending employees (John Doe should be "Pending")
- ✅ Shows approved employees (Jane Smith should be "Approved")
- ✅ Pending employees have "Approve" and "Reject" buttons
- ✅ Approved employees show "✓ Approved" status

**What to Check**:

- All employee information displays correctly
- Status badges show proper colors
- Buttons are clickable

---

### Test 3: Approve Employee (Admin)

**Objective**: Verify admin can approve pending employees

**Steps**:

1. Logged in as Admin
2. Find "John Doe" in "Pending" status
3. Click "Approve" button
4. Observe the result

**Expected Result**:

- ✅ Success message appears: "✓ Employee approved successfully!"
- ✅ John Doe status changes to "Approved"
- ✅ Buttons change to "✓ Approved" text
- ✅ Cannot approve again

**What to Check**:

- Success notification displays
- Status updates immediately
- Button states change appropriately

---

### Test 4: Reject Employee (Admin)

**Objective**: Verify admin can reject pending employees

**Steps**:

1. Logged in as Admin
2. Find another pending employee
3. Click "Reject" button
4. Observe the result

**Expected Result**:

- ✅ Success message appears: "✓ Employee rejected successfully!"
- ✅ Employee removed from list
- ✅ Employee no longer appears in table

**What to Check**:

- Employee disappears from list
- No errors occur
- Success message displays

---

### Test 5: Assign Task to Employee (Admin)

**Objective**: Verify admin can create and assign tasks

**Steps**:

1. Logged in as Admin
2. Click "Assign Tasks" tab
3. Fill in form:
   - Title: `Complete Project Report`
   - Description: `Write comprehensive project report`
   - Assign To: `Jane Smith`
   - Due Date: `2024-02-28`
4. Click "Assign Task" button

**Expected Result**:

- ✅ Success message: "✓ Task assigned successfully!"
- ✅ Form clears
- ✅ Task appears in "All Tasks" tab

**What to Check**:

- Form validation works
- All fields accept input
- Success confirmation displays
- Task created with correct details

---

### Test 6: View All Tasks (Admin)

**Objective**: Verify admin can see all assigned tasks

**Steps**:

1. Logged in as Admin
2. Click "All Tasks" tab
3. Review the task table

**Expected Result**:

- ✅ Table displays all tasks
- ✅ Shows columns: Task Title, Assigned To, Status, Due Date, Created Date
- ✅ Shows newly created task
- ✅ Shows status badges with colors
- ✅ Employee names and emails match

**What to Check**:

- All tasks display correctly
- Status badges show proper formatting
- Due dates format properly
- No duplicate tasks

---

### Test 7: Admin Logout

**Objective**: Verify admin can logout

**Steps**:

1. Logged in as Admin
2. Click "Logout" button in header

**Expected Result**:

- ✅ Returns to portal selection page
- ✅ All admin data cleared
- ✅ Can re-login

**What to Check**:

- Properly returns to login selection
- Session cleared
- No errors

---

### Test 8: Employee Registration

**Objective**: Verify new employee registration

**Steps**:

1. Click "Employee Portal" button
2. Click "Register here" link
3. Fill registration form:
   - Full Name: `Test Employee`
   - Email: `test@example.com`
   - Password: `testpass123`
4. Click "Register" button

**Expected Result**:

- ✅ Success message: "✓ Registration successful! Please wait for admin approval."
- ✅ Form clears
- ✅ Can click "Login here" to return to login

**What to Check**:

- All fields required
- Form validates input
- Success message displays
- Form resets after submission

---

### Test 9: Employee Login - Pre-Approved

**Objective**: Verify approved employee can login

**Steps**:

1. Click "Employee Portal" button
2. Enter Email: `jane@example.com`
3. Enter Password: `pass456`
4. Click "Login" button

**Expected Result**:

- ✅ Login successful
- ✅ Employee Dashboard displays
- ✅ Greeting shows: "Jane - Tasks Dashboard"
- ✅ Task list appears with assigned tasks

**What to Check**:

- Dashboard loads
- Employee name displays
- Tasks populate correctly
- No error messages

---

### Test 10: Employee View Tasks

**Objective**: Verify employee can see assigned tasks

**Steps**:

1. Logged in as Jane
2. Review the tasks displayed

**Expected Result**:

- ✅ Shows task cards with:
  - Task title
  - Task description
  - Status badge (color-coded)
  - Dates (Created, Due)
  - Three status buttons: Pending, In Progress, Completed

**What to Check**:

- Task information displays correctly
- Status badges have proper colors
- Buttons are functional
- Dates format properly

---

### Test 11: Employee Update Task Status

**Objective**: Verify employee can change task status

**Steps**:

1. Logged in as Jane
2. Find a task with status "Pending"
3. Click different status buttons in sequence:
   - Click "In Progress"
   - Then click "Completed"
   - Then click "Pending"
4. Observe changes

**Expected Result**:

- ✅ Each click updates status
- ✅ Success message appears after each update
- ✅ Active status button becomes highlighted/bold
- ✅ Inactive buttons appear dimmed (disabled)
- ✅ Status badge text updates

**What to Check**:

- Status updates immediately
- Success confirmation shows
- Button states reflect current status
- Can change status multiple times

---

### Test 12: Employee Login - Pending Approval

**Objective**: Verify unapproved employee cannot login

**Steps**:

1. Click "Employee Portal" button
2. Try to login with:
   - Email: `john@example.com`
   - Password: `pass123`
3. Click "Login" button

**Expected Result**:

- ✅ Login fails
- ✅ Error message displays: "⏳ Your account is pending admin approval. Please wait."
- ✅ Remains on login page

**What to Check**:

- Can't access dashboard
- Proper error message shown
- Guided to wait for approval
- Can try login again

---

### Test 13: Employee Logout

**Objective**: Verify employee logout functionality

**Steps**:

1. Logged in as Employee
2. Click "Logout" button

**Expected Result**:

- ✅ Returns to portal selection
- ✅ Session cleared
- ✅ Must login again to access

**What to Check**:

- Returns to correct page
- Session properly cleared
- Can re-login

---

### Test 14: Switch Between Portals

**Objective**: Verify switching between Admin and Employee portals

**Steps**:

1. Login as Admin
2. Click "Logout"
3. Click "Employee Portal"
4. Login as Jane
5. Verify different dashboard displays

**Expected Result**:

- ✅ Portals have distinct UIs
- ✅ Different features available
- ✅ Data doesn't cross between portals
- ✅ Can switch back and forth

**What to Check**:

- UI differences clear
- No data leaks between portals
- Navigation works smoothly

---

## 🔍 Edge Cases to Test

### Test 15: Invalid Login Credentials

**Steps**:

1. Employee Portal
2. Enter wrong email/password
3. Try various combinations

**Expected Result**:

- ✅ Error message: "Invalid email or password"
- ✅ Can retry

---

### Test 16: Empty Form Fields

**Steps**:

1. Try submitting forms without filling fields
2. Register: Try without name/email/password
3. Create Task: Try without title/assignee

**Expected Result**:

- ✅ Form validation prevents submission
- ✅ Error messages guide user
- ✅ Can't submit incomplete data

---

### Test 17: Duplicate Employee Email

**Steps**:

1. Try registering with existing email
2. Use: `jane@example.com`

**Expected Result**:

- ✅ Error message: "Email already registered"
- ✅ Registration fails
- ✅ Not added to system

---

### Test 18: Task Status Workflow

**Steps**:

1. Track complete lifecycle:
   - Pending → In Progress → Completed → Back to Pending

**Expected Result**:

- ✅ Can change any direction
- ✅ All transitions work
- ✅ Updates reflect immediately

---

## 📊 Admin Workflow Complete Test

**Objective**: Full workflow from employee registration to task completion

**Steps**:

1. **Admin**: Login (admin@task.com / admin123)
2. **Admin**: Find pending employee "John Doe"
3. **Admin**: Click "Approve"
4. **Admin**: Go to "Assign Tasks" tab
5. **Admin**: Assign task to newly approved John
6. **Admin**: View in "All Tasks" - see new task
7. **Admin**: Logout

Then:

8. **Employee**: Login as John (john@example.com / pass123)
9. **Employee**: See assigned task
10. **Employee**: Change status Pending → In Progress
11. **Employee**: Change status In Progress → Completed
12. **Employee**: Logout

Then:

13. **Admin**: Login again
14. **Admin**: Go to "All Tasks"
15. **Admin**: Verify John's task shows "Completed"

**Expected Result**:

- ✅ Everything works end-to-end
- ✅ Data persists during session
- ✅ All features functional

---

## 🚨 Error Scenarios to Test

| Scenario                | Expected Behavior                    |
| ----------------------- | ------------------------------------ |
| Network disconnected    | Error message, can retry             |
| Backend down            | Connection error shown               |
| Invalid form data       | Validation prevents submit           |
| Duplicate email         | Error message displays               |
| Missing required fields | Form won't submit                    |
| Browser back button     | App state maintained                 |
| Page refresh            | Session persists (in single session) |

---

## ✅ Post-Test Checklist

- [ ] All 18 test scenarios passed
- [ ] No console errors
- [ ] No 404 errors
- [ ] All buttons responsive
- [ ] Forms validate properly
- [ ] Messages display correctly
- [ ] Data updates immediately
- [ ] Logout clears session
- [ ] Can switch portals
- [ ] Admin and Employee features separate
- [ ] UI displays properly
- [ ] No styling issues
- [ ] Responsive on resize
- [ ] Server logs show requests

---

## 🐛 Bug Report Template

If you find issues, note:

```
Title: [Brief description]

Expected Behavior:
[What should happen]

Actual Behavior:
[What actually happened]

Steps to Reproduce:
1. [Step 1]
2. [Step 2]
3. [Step 3]

Environment:
- Browser: [Chrome/Firefox/etc]
- OS: [Windows/Mac/Linux]
- Port: 3000/5000
- Error Message: [If any]
```

---

## 📈 Performance Testing

```bash
# Check response time
# Open Browser DevTools → Network tab
# Perform actions and observe:
- Request duration
- Response size
- Number of API calls
```

---

## ✨ Success Indicators

All tests passing means:

- ✅ Frontend works correctly
- ✅ Backend API functions properly
- ✅ Data flows bidirectionally
- ✅ UI is responsive
- ✅ Error handling works
- ✅ Authentication works
- ✅ Authorization works
- ✅ Ready for use!

---

**Generated by AI for comprehensive testing**
