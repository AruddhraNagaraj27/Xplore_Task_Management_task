const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ==================== MOCK DATA ====================
let employees = [
  {
    id: uuidv4(),
    name: 'John Doe',
    email: 'john@example.com',
    password: 'pass123',
    approved: false,
    registeredAt: new Date('2024-01-15')
  },
  {
    id: uuidv4(),
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'pass456',
    approved: true,
    registeredAt: new Date('2024-01-10')
  },
  {
    id: uuidv4(),
    name: 'Mike Johnson',
    email: 'mike@example.com',
    password: 'pass789',
    approved: true,
    registeredAt: new Date('2024-01-20')
  }
];

let tasks = [
  {
    id: uuidv4(),
    title: 'Complete Project Documentation',
    description: 'Write detailed documentation for the new API',
    assignedTo: employees.find(e => e.approved && e.email === 'jane@example.com')?.id,
    status: 'In Progress',
    createdAt: new Date('2024-02-01'),
    dueDate: new Date('2024-02-15')
  },
  {
    id: uuidv4(),
    title: 'Design Database Schema',
    description: 'Create the database schema for the project',
    assignedTo: employees.find(e => e.approved && e.email === 'mike@example.com')?.id,
    status: 'Pending',
    createdAt: new Date('2024-02-05'),
    dueDate: new Date('2024-02-20')
  }
];

// Default Admin Credentials
const ADMIN_EMAIL = 'admin@task.com';
const ADMIN_PASSWORD = 'admin123';

// ==================== ADMIN ROUTES ====================

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    res.json({
      success: true,
      message: 'Admin login successful',
      admin: {
        id: 'admin-001',
        email: ADMIN_EMAIL,
        role: 'admin'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid admin credentials'
    });
  }
});

// Get all employee registrations (including unapproved)
app.get('/api/admin/employees', (req, res) => {
  const employeeList = employees.map(emp => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    approved: emp.approved,
    registeredAt: emp.registeredAt
  }));
  res.json(employeeList);
});

// Approve employee login access
app.put('/api/admin/employees/:id/approve', (req, res) => {
  const employee = employees.find(e => e.id === req.params.id);

  if (!employee) {
    return res.status(404).json({
      success: false,
      message: 'Employee not found'
    });
  }

  employee.approved = true;
  res.json({
    success: true,
    message: 'Employee approved successfully',
    employee: {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      approved: employee.approved
    }
  });
});

// Reject employee
app.delete('/api/admin/employees/:id', (req, res) => {
  const index = employees.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Employee not found'
    });
  }

  employees.splice(index, 1);
  res.json({
    success: true,
    message: 'Employee rejected successfully'
  });
});

// Create and assign task to employee
app.post('/api/admin/tasks', (req, res) => {
  const { title, description, assignedTo, dueDate } = req.body;

  if (!title || !assignedTo) {
    return res.status(400).json({
      success: false,
      message: 'Title and assignedTo are required'
    });
  }

  const employee = employees.find(e => e.id === assignedTo);
  if (!employee) {
    return res.status(404).json({
      success: false,
      message: 'Employee not found'
    });
  }

  const newTask = {
    id: uuidv4(),
    title,
    description: description || '',
    assignedTo,
    status: 'Pending',
    createdAt: new Date(),
    dueDate: dueDate ? new Date(dueDate) : null
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: 'Task assigned successfully',
    task: newTask
  });
});

// Get all tasks (Admin view)
app.get('/api/admin/tasks', (req, res) => {
  const tasksWithEmployee = tasks.map(task => {
    const employee = employees.find(e => e.id === task.assignedTo);
    return {
      ...task,
      assignedToName: employee?.name || 'Unknown',
      assignedToEmail: employee?.email || 'Unknown'
    };
  });
  res.json(tasksWithEmployee);
});

// ==================== EMPLOYEE ROUTES ====================

// Employee Registration
app.post('/api/employee/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and password are required'
    });
  }

  const existingEmployee = employees.find(e => e.email === email);
  if (existingEmployee) {
    return res.status(400).json({
      success: false,
      message: 'Email already registered'
    });
  }

  const newEmployee = {
    id: uuidv4(),
    name,
    email,
    password,
    approved: false,
    registeredAt: new Date()
  };

  employees.push(newEmployee);

  res.status(201).json({
    success: true,
    message: 'Registration successful. Please wait for admin approval.',
    employee: {
      id: newEmployee.id,
      name: newEmployee.name,
      email: newEmployee.email,
      approved: newEmployee.approved
    }
  });
});

// Employee Login
app.post('/api/employee/login', (req, res) => {
  const { email, password } = req.body;

  const employee = employees.find(e => e.email === email && e.password === password);

  if (!employee) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  if (!employee.approved) {
    return res.status(403).json({
      success: false,
      message: 'Your account is pending admin approval'
    });
  }

  res.json({
    success: true,
    message: 'Login successful',
    employee: {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      approved: employee.approved
    }
  });
});

// Get assigned tasks for employee
app.get('/api/employee/:employeeId/tasks', (req, res) => {
  const employeeTasks = tasks.filter(t => t.assignedTo === req.params.employeeId);
  res.json(employeeTasks);
});

// Update task status
app.put('/api/employee/tasks/:taskId/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['Pending', 'In Progress', 'Completed'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid status. Must be Pending, In Progress, or Completed'
    });
  }

  const task = tasks.find(t => t.id === req.params.taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  task.status = status;

  res.json({
    success: true,
    message: 'Task status updated successfully',
    task
  });
});

// ==================== ROUTES ====================

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    message: 'AI Generated Task Management System Backend - AI Generated Code'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 This project was generated by AI`);
  console.log(`\n📋 Sample Credentials:`);
  console.log(`   Admin - Email: ${ADMIN_EMAIL}, Password: ${ADMIN_PASSWORD}`);
  console.log(`   Employee Sample - Email: jane@example.com, Password: pass456 (already approved)`);
});
