# 🎯 Quick Reference Guide

> **⚡ AI Generated Task Management System**

## 📋 File Reference

### Root Files

| File                 | Purpose                         |
| -------------------- | ------------------------------- |
| `README.md`          | Complete documentation          |
| `QUICK_START.md`     | 30-second setup guide           |
| `DEVELOPER.md`       | Code explanation & architecture |
| `ARCHITECTURE.md`    | System flows & diagrams         |
| `PROJECT_SUMMARY.md` | Feature overview                |
| `package.json`       | Root dependencies & npm scripts |
| `.env.example`       | Environment variables template  |
| `.gitignore`         | Git ignore rules                |
| `setup.bat`          | Windows setup automation        |
| `setup.sh`           | Linux/Mac setup automation      |

### Backend Files

| File               | Purpose                            |
| ------------------ | ---------------------------------- |
| `server/server.js` | Express.js backend with API routes |

### Frontend Files

| File                                      | Purpose                    |
| ----------------------------------------- | -------------------------- |
| `client/package.json`                     | React dependencies         |
| `client/public/index.html`                | HTML entry point           |
| `client/src/App.js`                       | Main React component       |
| `client/src/App.css`                      | Global styles              |
| `client/src/index.js`                     | React DOM render           |
| `client/src/components/LoginSelection.js` | Portal selection component |
| `client/src/components/AdminPortal.js`    | Admin dashboard            |
| `client/src/components/EmployeePortal.js` | Employee dashboard         |

## 🚀 Quick Commands

```bash
# Install all dependencies
npm run install-all

# Start backend (Terminal 1)
npm start

# Start frontend (Terminal 2)
npm run client

# Build for production
cd client && npm run build

# Run specific backend in different port
PORT=5001 npm start
```

## 🔑 Admin Endpoints Summary

```javascript
// Login
POST /api/admin/login
// Body: {email, password}

// Get employees
GET /api/admin/employees

// Approve employee
PUT /api/admin/employees/:id/approve

// Reject employee
DELETE /api/admin/employees/:id

// Create task
POST /api/admin/tasks
// Body: {title, description, assignedTo, dueDate}

// Get all tasks
GET /api/admin/tasks
```

## 👤 Employee Endpoints Summary

```javascript
// Register
POST /api/employee/register
// Body: {name, email, password}

// Login
POST /api/employee/login
// Body: {email, password}

// Get my tasks
GET /api/employee/:employeeId/tasks

// Update task status
PUT /api/employee/tasks/:taskId/status
// Body: {status}
```

## 🧪 Test Credentials

```
ADMIN:
Email: admin@task.com
Password: admin123

EMPLOYEE (Approved):
Email: jane@example.com
Password: pass456

EMPLOYEE (Pending):
Email: john@example.com
Password: pass123
```

## 🎨 CSS Classes Reference

```css
/* Main Layout */
.portal-container     /* Main wrapper */
.portal-header        /* Header bar */
.portal-content       /* Content area */

/* Forms */
.login-container
.form-group
.form-row
.task-form

/* Tables */
.table
.table th
.table td

/* Cards */
.task-card
.task-details
.task-detail-item

/* Buttons */
.btn
.btn-primary
.btn-secondary
.btn-success
.btn-danger
.btn-sm

/* Status Badges */
.status-badge
.status-pending
.status-approved
.status-in-progress
.status-completed

/* Messages */
.message
.message-success
.message-error
.message-info
.message-warning
```

## 📊 Component Props & State

### App.js

```javascript
State:
- currentView: 'selection' | 'admin' | 'employee'
- adminLoggedIn: boolean
- employeeLoggedIn: boolean
- currentEmployee: object | null
```

### AdminPortal.js

```javascript
State:
- isLoggedIn: boolean
- email, password: strings
- activeTab: 'employees' | 'tasks' | 'all-tasks'
- employees: array
- tasks: array
- taskForm: {title, description, assignedTo, dueDate}
```

### EmployeePortal.js

```javascript
State:
- showLogin: boolean
- isRegistering: boolean
- email, password, name: strings
- currentEmployee: object
- tasks: array
```

## 🔐 Security Notes

⚠️ **This is a demo app - NOT production ready**

Current vulnerabilities:

- ❌ Plaintext passwords
- ❌ No JWT tokens
- ❌ No rate limiting
- ❌ No input sanitization
- ❌ Simple credential matching

For production, add:

- ✅ Password hashing (bcrypt)
- ✅ JWT authentication
- ✅ HTTPS/TLS
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS restrictions

## 📱 Browser Compatibility

| Browser | Support          |
| ------- | ---------------- |
| Chrome  | ✅ Latest        |
| Firefox | ✅ Latest        |
| Safari  | ✅ Latest        |
| Edge    | ✅ Latest        |
| IE 11   | ❌ Not supported |

## 🐛 Common Issues & Solutions

| Issue                       | Solution                                      |
| --------------------------- | --------------------------------------------- |
| CORS Error                  | Ensure backend on 5000, frontend on 3000      |
| Port already in use         | Kill process or use different port            |
| Dependencies not installing | `npm cache clean --force` then try again      |
| Blank page                  | Check browser console, verify API URL         |
| Task list empty             | Approve employee, then admin must create task |

## 📈 Performance Tips

1. **Use React DevTools** - Debug components
2. **Check Network Tab** - Monitor API calls
3. **Add Pagination** - For large employee lists
4. **Implement Search** - Filter employees quickly
5. **Optimize Re-renders** - Use React.memo()

## 🎓 Key Learning Points

```javascript
// React Hooks
useState()     // State management
useEffect()    // Side effects

// HTTP Requests
axios.get()
axios.post()
axios.put()
axios.delete()

// Async/Await
async/await    // Handle promises

// Array Methods
.map()         // Transform data
.filter()      // Filter data
.find()        // Find single item
```

## 📖 Workflow Examples

### Example 1: Approve Employee

```
1. Admin Portal
2. Employee Registrations tab
3. Find John Doe (Pending)
4. Click "Approve" button
5. PUT /api/admin/employees/:id/approve
6. Status changes to "Approved" ✓
```

### Example 2: Assign Task

```
1. Admin Portal
2. Assign Tasks tab
3. Fill form:
   - Title: "Review Code"
   - Description: "Review PR #123"
   - Assign To: Jane Smith
   - Due Date: 2024-02-28
4. Click "Assign Task"
5. Task created in database ✓
```

### Example 3: Complete Task

```
1. Employee Portal
2. Login: jane@example.com / pass456
3. See "Review Code" task
4. Click "In Progress"
5. Work on task...
6. Click "Completed"
7. Status updated to Completed ✓
```

## 🔄 Data Flow Summary

```
User Input → Component State → API Call → Backend Processing →
Response → State Update → Component Re-render → UI Update
```

## 📊 Sample Data Structure

### Employee Object

```javascript
{
  id: "uuid-string",
  name: "Jane Smith",
  email: "jane@example.com",
  password: "pass456",        // Plain text (demo)
  approved: true,
  registeredAt: Date
}
```

### Task Object

```javascript
{
  id: "uuid-string",
  title: "Complete Documentation",
  description: "Write API docs",
  assignedTo: "employee-id",
  status: "In Progress",      // Pending, In Progress, Completed
  createdAt: Date,
  dueDate: Date
}
```

## 🚀 Deployment Checklist

- [ ] Test all features locally
- [ ] Build React app: `npm run build`
- [ ] Review console for errors
- [ ] Test on different browsers
- [ ] Update API URL for production
- [ ] Deploy backend to hosting service
- [ ] Deploy frontend to CDN
- [ ] Test live application
- [ ] Monitor for errors
- [ ] Set up logging

## 📚 Additional Resources

| Resource     | Link/Info             |
| ------------ | --------------------- |
| React Docs   | reactjs.org           |
| Express Docs | expressjs.com         |
| Axios Docs   | axios-http.com        |
| Node.js Docs | nodejs.org            |
| MDN CSS      | developer.mozilla.org |

---

**⚡ Generated by AI - Use for learning and demo purposes**

For full documentation, see README.md
