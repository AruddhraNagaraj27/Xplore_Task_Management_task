import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPortal({ onLogout, onLogin }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('employees');
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Task form state
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assignedTo: '',
    dueDate: ''
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', {
        email,
        password
      });

      setSuccess('✓ Login successful!');
      setIsLoggedIn(true);
      onLogin(response.data.admin);
      fetchEmployees();
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/admin/employees');
      setEmployees(response.data);
    } catch (err) {
      setError('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/tasks');
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  const handleApproveEmployee = async (employeeId) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/employees/${employeeId}/approve`);
      setSuccess('✓ Employee approved successfully!');
      fetchEmployees();
    } catch (err) {
      setError('Failed to approve employee');
    }
  };

  const handleRejectEmployee = async (employeeId) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/employees/${employeeId}`);
      setSuccess('✓ Employee rejected successfully!');
      fetchEmployees();
    } catch (err) {
      setError('Failed to reject employee');
    }
  };

  const handleAssignTask = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!taskForm.title || !taskForm.assignedTo) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      await axios.post('http://localhost:5000/api/admin/tasks', taskForm);
      setSuccess('✓ Task assigned successfully!');
      setTaskForm({
        title: '',
        description: '',
        assignedTo: '',
        dueDate: ''
      });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign task');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutClick = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setError('');
    setSuccess('');
    onLogout();
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <h2>🔐 Admin Login</h2>
        {error && <div className="message message-error">{error}</div>}
        {success && <div className="message message-success">{success}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@task.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
            />
          </div>
          <div className="form-group">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>
        </form>
        <div style={{ marginTop: '20px', padding: '15px', background: '#e7f3ff', borderRadius: '5px', fontSize: '13px', color: '#0066cc' }}>
          <strong>Demo Credentials:</strong><br/>
          Email: admin@task.com<br/>
          Password: admin123
        </div>
      </div>
    );
  }

  return (
    <div className="portal-container">
      <div className="portal-header">
        <h1>👨‍💼 Admin Dashboard</h1>
        <div className="header-controls">
          <button className="logout-btn" onClick={handleLogoutClick}>Logout</button>
        </div>
      </div>

      <div className="portal-content">
        {error && <div className="message message-error">{error}</div>}
        {success && <div className="message message-success">{success}</div>}

        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`}
            onClick={() => setActiveTab('employees')}
          >
            👥 Employee Registrations
          </button>
          <button
            className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            📝 Assign Tasks
          </button>
          <button
            className={`tab-btn ${activeTab === 'all-tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('all-tasks')}
          >
            📋 All Tasks
          </button>
        </div>

        {/* EMPLOYEE REGISTRATIONS TAB */}
        {activeTab === 'employees' && (
          <div className="section">
            <h3>👥 Employee Registrations</h3>
            {loading ? (
              <div className="loading">Loading employees...</div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Registered Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>
                        <span className={`status-badge ${employee.approved ? 'status-approved' : 'status-not-approved'}`}>
                          {employee.approved ? 'Approved' : 'Pending'}
                        </span>
                      </td>
                      <td>{new Date(employee.registeredAt).toLocaleDateString()}</td>
                      <td>
                        {!employee.approved && (
                          <>
                            <button
                              className="btn btn-sm btn-success"
                              onClick={() => handleApproveEmployee(employee.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleRejectEmployee(employee.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {employee.approved && (
                          <span style={{ color: '#27ae60', fontWeight: '600' }}>✓ Approved</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ASSIGN TASKS TAB */}
        {activeTab === 'tasks' && (
          <div className="section">
            <h3>📝 Assign New Task</h3>
            <form className="task-form" onSubmit={handleAssignTask}>
              <div className="form-row">
                <div className="form-group">
                  <label>Task Title *</label>
                  <input
                    type="text"
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    placeholder="Enter task title"
                  />
                </div>
                <div className="form-group">
                  <label>Assign To *</label>
                  <select
                    value={taskForm.assignedTo}
                    onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                  >
                    <option value="">Select Employee</option>
                    {employees
                      .filter(emp => emp.approved)
                      .map(emp => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} ({emp.email})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row full">
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                    placeholder="Enter task description"
                  />
                </div>
              </div>

              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Assigning...' : 'Assign Task'}
              </button>
            </form>
          </div>
        )}

        {/* ALL TASKS TAB */}
        {activeTab === 'all-tasks' && (
          <div className="section">
            <h3>📋 All Assigned Tasks</h3>
            {loading ? (
              <div className="loading">Loading tasks...</div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Task Title</th>
                    <th>Assigned To</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Created Date</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td><strong>{task.title}</strong></td>
                      <td>{task.assignedToName} ({task.assignedToEmail})</td>
                      <td>
                        <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                          {task.status}
                        </span>
                      </td>
                      <td>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '-'}</td>
                      <td>{new Date(task.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPortal;
