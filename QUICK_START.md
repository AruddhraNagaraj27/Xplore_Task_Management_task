# 🚀 Quick Start Guide

This project was **generated entirely by AI** ✨

## ⚡ 30-Second Setup

### Windows Users

```batch
setup.bat
```

### Mac/Linux Users

```bash
chmod +x setup.sh
./setup.sh
```

## ▶️ Run the Application

### Terminal 1 - Backend (Port 5000)

```bash
npm start
```

### Terminal 2 - Frontend (Port 3000)

```bash
npm run client
```

**Open browser:** http://localhost:3000

---

## 🔑 Demo Credentials

| Role     | Email            | Password | Status   |
| -------- | ---------------- | -------- | -------- |
| Admin    | admin@task.com   | admin123 | Ready    |
| Employee | jane@example.com | pass456  | Approved |
| Employee | john@example.com | pass123  | Pending  |

---

## 📝 What You Can Do

### As Admin 👨‍💼

- ✅ Login with default credentials
- 👥 View employee registrations
- ✔️ Approve/Reject employees
- 📌 Assign tasks to employees
- 📊 View all tasks and status

### As Employee 👤

- 📝 Register (or login as jane@example.com)
- 🔍 View assigned tasks
- 🔄 Update task status
- ✓ Mark tasks as complete

---

## 🎯 Quick Workflow

### Try Admin Portal First

1. Click "Admin Portal"
2. Login: `admin@task.com` / `admin123`
3. Go to "Employee Registrations"
4. Click "Approve" on John Doe
5. Go to "Assign Tasks"
6. Create a task for Jane Smith
7. Go to "All Tasks" to see updated list

### Then Try Employee Portal

1. Click "Employee Portal"
2. Login: `jane@example.com` / `pass456`
3. See the task you assigned
4. Change status: Pending → In Progress → Completed

---

## 📁 Project Structure

```
xplore_task/
├── server/
│   └── server.js           # Backend API
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       └── App.js
└── README.md
```

---

## 🔧 Troubleshooting

**Port 5000 or 3000 already in use?**

```bash
# Kill process on port 5000
npx tskill node

# Or run on different port
PORT=5001 npm start
```

**Dependencies not installing?**

```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

**CORS errors?**

- Make sure backend (port 5000) is running first
- Frontend should be on port 3000

---

## ✨ Features Highlights

- 🎨 Beautiful modern UI
- 📱 Responsive design
- ⚡ No database needed
- 🔐 Login system
- 📊 Task management
- 🔄 Real-time status updates

---

## 📚 Learn More

See [README.md](README.md) for detailed documentation.

---

**Built with ❤️ by AI**
