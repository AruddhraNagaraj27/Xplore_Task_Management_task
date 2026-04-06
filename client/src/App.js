import React, { useState } from 'react';
import AdminPortal from './components/AdminPortal';
import EmployeePortal from './components/EmployeePortal';
import LoginSelection from './components/LoginSelection';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('selection'); // selection, admin, employee
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [employeeLoggedIn, setEmployeeLoggedIn] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);

  const handleAdminLogin = (admin) => {
    setAdminLoggedIn(true);
    setCurrentView('admin');
  };

  const handleEmployeeLogin = (employee) => {
    setEmployeeLoggedIn(true);
    setCurrentEmployee(employee);
    setCurrentView('employee');
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setEmployeeLoggedIn(false);
    setCurrentEmployee(null);
    setCurrentView('selection');
  };

  return (
    <div className="App">
      {currentView === 'selection' && (
        <LoginSelection onSelectPortal={setCurrentView} />
      )}
      {currentView === 'admin' && (
        <AdminPortal onLogout={handleLogout} onLogin={handleAdminLogin} />
      )}
      {currentView === 'employee' && (
        <EmployeePortal 
          onLogout={handleLogout} 
          onLogin={handleEmployeeLogin}
          currentEmployee={currentEmployee}
          setCurrentEmployee={setCurrentEmployee}
        />
      )}
    </div>
  );
}

export default App;
