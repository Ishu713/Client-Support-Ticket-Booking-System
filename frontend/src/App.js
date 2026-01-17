import React, { useEffect, useState } from 'react';
import ClientForm from './components/ClientForm';
import ClientTickets from './components/ClientTickets';
import StaffDashboard from './components/StaffDashboard';
import Login from './components/Login';
import './styles/App.css';

function App() {
  const [view, setView] = useState('client');
  const [token, setToken] = useState(localStorage.getItem('authToken') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('authUser');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('authUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('authUser');
    }
  }, [user]);

  const handleLogin = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    setView('client');
  };

  const handleLogout = () => {
    setToken('');
    setUser(null);
  };

  const clientNav = (
    <>
      <button
        className={view === 'client' ? 'active' : ''}
        onClick={() => setView('client')}
      >
        Client View
      </button>
      <button
        className={view === 'staff' ? 'active' : ''}
        onClick={() => setView('staff')}
      >
        Staff Dashboard
      </button>
    </>
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Support Ticket System</h1>
        <nav className="nav">
          {clientNav}
          {token ? (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button
              className={view === 'login' ? 'active' : ''}
              onClick={() => setView('login')}
            >
              Login
            </button>
          )}
        </nav>
      </header>

      <main className="main-content">
        {view === 'staff' && <StaffDashboard />}

        {view === 'login' && !token && <Login onLogin={handleLogin} />}

        {view === 'client' && (
          <>
            {token ? (
              <div>
                <ClientForm token={token} user={user} />
                <ClientTickets token={token} />
              </div>
            ) : (
              <Login onLogin={handleLogin} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;

