
import React, { useState } from 'react';
import Login from './components/Login';
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen font-sans">
        {isLoggedIn ? <Layout /> : <Login onLogin={handleLogin} />}
      </div>
    </ThemeProvider>
  );
}

export default App;
