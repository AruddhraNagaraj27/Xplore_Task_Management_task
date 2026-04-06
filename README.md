# Admin & Employee Task Management System
A complete MERN stack web application with separate Admin and Employee portals for task management.

## 🎯 Features

### Admin Portal

- ✅ Admin login with default credentials
- 📊 View all employee registrations
- ✔️ Approve or reject employee access
- 📝 Assign tasks to approved employees
- 📋 View all assigned tasks and their status

### Employee Portal

- 📝 User registration (requires admin approval)
- 🔐 Login (only after admin approval)
- 👀 View assigned tasks
- 🔄 Update task status (Pending → In Progress → Completed)

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: Mock Data (In-Memory)
- **HTTP Client**: Axios
- **Styling**: CSS3 with Glassmorphism

## 📁 Project Structure

```
xplore_task/
├── server/
│   └── server.js              # Express backend with mock data
├── client/
│   ├── public/
│   │   └── index.html         # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminPortal.js        # Admin dashboard
│   │   │   ├── EmployeePortal.js     # Employee dashboard
│   │   │   └── LoginSelection.js     # Portal selection
│   │   ├── App.js             # Main app component
│   │   ├── App.css            # Global styles
│   │   └── index.js           # React entry point
│   └── package.json           # Frontend dependencies
├── package.json               # Root dependencies
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Clone/Navigate to project**

```bash
cd xplore_task
```

2. **Install dependencies**

```bash
npm run install-all
```

This will install both backend and frontend dependencies.

### Running the Application

#### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Start Backend Server:**

```bash
npm start
```

Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend Client:**

```bash
npm run client
```

Frontend will run on `http://localhost:3000`

#### Option 2: Run Backend Only (for testing API)

```bash
npm start
# Access API at http://localhost:5000/api
```

## 📝 Demo Credentials

### Admin Login

```
Email: admin@task.com
Password: admin123
```

### Employee (Pre-approved)

```
Email: jane@example.com
Password: pass456
(Already approved - can login immediately)
```

### Employee (Pending Approval)

```
Email: john@example.com
Password: pass123
(Unapproved - needs admin approval first)
```

## 🔌 API Endpoints

### Admin Routes

```
POST   /api/admin/login                        # Admin login
GET    /api/admin/employees                    # Get all employees
PUT    /api/admin/employees/:id/approve        # Approve employee
DELETE /api/admin/employees/:id                # Reject employee
POST   /api/admin/tasks                        # Create task
GET    /api/admin/tasks                        # Get all tasks
```

### Employee Routes

```
POST   /api/employee/register                  # Register new employee
POST   /api/employee/login                     # Employee login
GET    /api/employee/:employeeId/tasks         # Get employee's tasks
PUT    /api/employee/tasks/:taskId/status      # Update task status
```

### Health Check

```
GET    /api/health                             # Server status
```

## 💾 Data Storage

- Uses **in-memory storage** - data resets on server restart
- Perfect for demo and testing purposes
- No database setup required

## 🎨 UI Features

- **Modern Design**: Gradient backgrounds and smooth transitions
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Color-coded Status Badges**: Visual task status indicators
- **Interactive Forms**: Real-time validation and feedback
- **Toast Notifications**: Success and error messages

## 🔐 User Workflows

### Admin Workflow

1. Login with admin credentials
2. View pending employee registrations
3. Approve employees to grant login access
4. Create and assign tasks to approved employees
5. Monitor task progress in real-time

### Employee Workflow

1. Register with email and password
2. Wait for admin approval
3. Login after approval
4. View assigned tasks
5. Update task status as needed
6. Track task progress

## 🚧 Workflow Examples

### Approving an Employee

1. Go to "Employee Registrations" tab
2. Find unapproved employee
3. Click "Approve" button
4. Employee can now login

### Assigning a Task

1. Go to "Assign Tasks" tab
2. Fill in task details
3. Select employee from dropdown (only approved employees)
4. Click "Assign Task"

### Updating Task Status

1. Employee logs in
2. Views assigned tasks
3. Clicks status button to update (Pending → In Progress → Completed)
4. Status updates immediately

## 🌟 Key Highlights

✅ **No Database Required** - Uses mock data for instant setup
✅ **AI-Generated Code** - Entire project created by AI
✅ **Ready to Deploy** - Can be hosted on any Node.js hosting
✅ **Educational** - Great for learning MERN stack
✅ **Full CRUD Operations** - Complete data manipulation capabilities

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🛠️ Customization

### Change Admin Credentials

Edit `server/server.js`:

```javascript
const ADMIN_EMAIL = "admin@task.com";
const ADMIN_PASSWORD = "admin123";
```

### Modify Initial Data

Edit the mock data objects at the top of `server/server.js`:

```javascript
let employees = [...]
let tasks = [...]
```

### Customize Styles

Edit `client/src/App.css` to change colors, fonts, and layouts

## 📦 Building for Production

```bash
cd client
npm run build
```

This creates an optimized production build in `client/build/`

## ⚠️ Limitations

- Data doesn't persist after server restart
- Single admin account only
- No email notifications
- No file attachments
- No advanced permission system

## 🎓 Learning Outcomes

By exploring this project, you'll learn:

- MERN stack fundamentals
- REST API design
- React hooks and state management
- Express middleware
- Component composition
- Form handling
- API integration

## 📄 License

MIT License - Feel free to use for learning and personal projects
---

