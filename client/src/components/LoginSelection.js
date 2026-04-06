import React from 'react';

function LoginSelection({ onSelectPortal }) {
  return (
    <div className="login-selection">
      <h1>📊 Task Management System</h1>
      <p style={{ color: '#666', marginBottom: '30px', fontSize: '14px' }}>
        Select your portal to continue
      </p>
      <div className="login-selection-buttons">
        <button 
          className="btn btn-primary"
          onClick={() => onSelectPortal('admin')}
          style={{ fontSize: '16px', padding: '15px 30px' }}
        >
          Admin Portal
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => onSelectPortal('employee')}
          style={{ fontSize: '16px', padding: '15px 30px' }}
        >
          Employee Portal
        </button>
      </div>
    </div>
  );
}

export default LoginSelection;
