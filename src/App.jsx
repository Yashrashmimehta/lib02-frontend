import { useState, useEffect } from 'react'; // CHANGED: added theme state handling
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Books from './pages/Books';
import MyBorrows from './pages/MyBorrows';
import AdminBooks from './pages/AdminBooks';

export default function App() {

  // CHANGED: dark/light mode state
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') !== 'light'
  );

  // CHANGED: saves theme + animates body background
  useEffect(() => {

    localStorage.setItem(
      'theme',
      darkMode ? 'dark' : 'light'
    );

    document.body.style.transition =
      'background 0.4s ease';

    document.body.style.background =
      darkMode ? '#0f0f1a' : '#f5f5f7';

  }, [darkMode]);

  return (
    <AuthProvider>

      <BrowserRouter>

        {/* CHANGED: passes darkMode props to Navbar */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>

          <Route
            path="/"
            element={<Navigate to="/books" />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* CHANGED: passes darkMode to Books page */}
          <Route
            path="/books"
            element={
              <ProtectedRoute>
                <Books darkMode={darkMode} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-borrows"
            element={
              <ProtectedRoute>
                <MyBorrows />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminBooks />
              </ProtectedRoute>
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}