import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EmployeePortal({ onLogout, onLogin, currentEmployee, setCurrentEmployee }) {
  const [showLogin, setShowLogin] = useState(!currentEmployee);
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentEmployee) {
      fetchEmployeeTasks();
    }
  }, [currentEmployee]);

  const fetchEmployeeTasks = async () => {
    if (!currentEmployee) return;
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/employee/${currentEmployee.id}/tasks`);
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/api/employee/register', {
        name,
        email,
        password
      });

      setSuccess('✓ Registration successful! Please wait for admin approval.');
      setName('');
      setEmail('');
      setPassword('');
      setIsRegistering(false);
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/api/employee/login', {
        email,
        password
      });

      setSuccess('✓ Login successful!');
      setCurrentEmployee(response.data.employee);
      setShowLogin(false);
      setEmail('');
      setPassword('');
      onLogin(response.data.employee);
    } catch (err) {
      const errorMsg = err.response?.data?.message;
      if (errorMsg?.includes('pending')) {
        setError('⏳ Your account is pending admin approval. Please wait.');
      } else {
        setError(errorMsg || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      setLoading(true);
      await axios.put(`http://localhost:5000/api/employee/tasks/${taskId}/status`, {
        status: newStatus
      });
      setSuccess('✓ Task status updated!');
      fetchEmployeeTasks();
      
      setTimeout(() => {
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutClick = () => {
    setCurrentEmployee(null);
    setShowLogin(true);
    setEmail('');
    setPassword('');
    setName('');
    setError('');
    setSuccess('');
    onLogout();
  };

  if (showLogin || !currentEmployee) {
    return (
      <div className="login-container">
        {!isRegistering ? (
          <>
            <h2>🔐 Employee Login</h2>
            {error && <div className="message message-error">{error}</div>}
            {success && <div className="message message-success">{success}</div>}
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </div>
              <div className="form-group">
                <button className="btn btn-primary" type="submit" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>
              </div>
            </form>
            <div className="login-message">
              Don't have an account? <a onClick={() => setIsRegistering(true)}>Register here</a>
            </div>
            <div style={{ marginTop: '20px', padding: '15px', background: '#e7f3ff', borderRadius: '5px', fontSize: '13px', color: '#0066cc' }}>
              <strong>Demo Credentials (Already Approved):</strong><br/>
              Email: jane@example.com<br/>
              Password: pass456
            </div>
          </>
        ) : (
          <>
            <h2>📝 Employee Registration</h2>
            {error && <div className="message message-error">{error}</div>}
            {success && <div className="message message-success">{success}</div>}
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                />
              </div>
              <div className="form-group">
                <button className="btn btn-primary" type="submit" disabled={loading}>
                  {loading ? 'Registering...' : 'Register'}
                </button>
              </div>
            </form>
            <div className="login-message">
              Already registered? <a onClick={() => setIsRegistering(false)}>Login here</a>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="portal-container">
      <div className="portal-header">
        <h1>👤 {currentEmployee.name} - Tasks Dashboard</h1>
        <div className="header-controls">
          <button className="logout-btn" onClick={handleLogoutClick}>Logout</button>
        </div>
      </div>

      <div className="portal-content">
        {error && <div className="message message-error">{error}</div>}
        {success && <div className="message message-success">{success}</div>}

        <div className="section">
          <h3>📋 My Assigned Tasks</h3>
          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="message message-info">
              ℹ️ No tasks assigned yet. Please wait for your admin to assign tasks.
            </div>
          ) : (
            <div>
              {tasks.map((task) => (
                <div key={task.id} className="task-card">
                  <h4>📌 {task.title}</h4>
                  <p>{task.description}</p>

                  <div className="task-details">
                    <div className="task-detail-item">
                      <span className="task-detail-label">Status</span>
                      <span className={`task-detail-value status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                        {task.status}
                      </span>
                    </div>
                    <div className="task-detail-item">
                      <span className="task-detail-label">Created Date</span>
                      <span className="task-detail-value">
                        {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="task-detail-item">
                      <span className="task-detail-label">Due Date</span>
                      <span className="task-detail-value">
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '-'}
                      </span>
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      className={`btn btn-sm ${task.status === 'Pending' ? 'btn-primary' : ''}`}
                      onClick={() => handleUpdateTaskStatus(task.id, 'Pending')}
                      disabled={task.status === 'Pending'}
                      style={task.status === 'Pending' ? {} : { opacity: 0.6 }}
                    >
                      Pending
                    </button>
                    <button
                      className={`btn btn-sm ${task.status === 'In Progress' ? 'btn-primary' : ''}`}
                      onClick={() => handleUpdateTaskStatus(task.id, 'In Progress')}
                      disabled={task.status === 'In Progress'}
                      style={task.status === 'In Progress' ? {} : { opacity: 0.6 }}
                    >
                      In Progress
                    </button>
                    <button
                      className={`btn btn-sm ${task.status === 'Completed' ? 'btn-success' : ''}`}
                      onClick={() => handleUpdateTaskStatus(task.id, 'Completed')}
                      disabled={task.status === 'Completed'}
                      style={task.status === 'Completed' ? {} : { opacity: 0.6 }}
                    >
                      Completed
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployeePortal;
