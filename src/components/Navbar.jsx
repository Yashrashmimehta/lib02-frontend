import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/*
========================================================
NAVBAR COMPONENT
========================================================
Features:
1. Dynamic dark/light theme toggle
2. Admin link visible only for admins
3. Animated theme switch button
4. Logout functionality
5. Active route highlighting
6. Smooth UI transitions
========================================================
*/

export default function Navbar({

  // CHANGED: props added for theme toggle support
  darkMode,
  setDarkMode

}) {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  /*
  ========================================================
  Handles user logout
  ========================================================
  */
  const handleLogout = () => {

    logout();

    navigate('/login');
  };

  /*
  ========================================================
  Checks active page for navbar highlighting
  ========================================================
  */
  const isActive = (path) =>
    location.pathname === path;

  return (
    <>
      <style>{`

        /*
        ========================================================
        GOOGLE FONTS
        ========================================================
        */
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500&display=swap');

        /*
        ========================================================
        NAVBAR ROOT
        ========================================================
        */
        .nav-root {

          /* CHANGED: dynamic navbar background for theme */
          background: ${darkMode
            ? '#0f0f1a'
            : '#ffffff'};

          /* CHANGED: dynamic border for light/dark mode */
          border-bottom: ${darkMode
            ? '1px solid rgba(255,255,255,0.07)'
            : '1px solid #e8e8e8'};

          padding: 0 40px;

          height: 64px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          position: sticky;

          top: 0;

          z-index: 100;

          /* CHANGED: smooth theme transition */
          transition: all 0.35s ease;
        }

        /*
        ========================================================
        BRAND / LOGO
        ========================================================
        */
        .nav-brand {

          font-family: 'Playfair Display', serif;

          font-size: 22px;

          /* CHANGED: dynamic text color */
          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          text-decoration: none;

          display: flex;

          align-items: center;

          gap: 10px;

          letter-spacing: 0.3px;

          transition: all 0.35s ease;
        }

        /*
        ========================================================
        LOGO DOT
        ========================================================
        */
        .nav-brand-dot {

          width: 8px;

          height: 8px;

          background: #7c6af5;

          border-radius: 50%;

          display: inline-block;
        }

        /*
        ========================================================
        NAV LINKS CONTAINER
        ========================================================
        */
        .nav-links {

          display: flex;

          align-items: center;

          gap: 4px;
        }

        /*
        ========================================================
        NAV LINKS
        ========================================================
        */
        .nav-link {

          font-family: 'DM Sans', sans-serif;

          font-size: 14px;

          /* CHANGED: dynamic link colors */
          color: ${darkMode
            ? 'rgba(255,255,255,0.55)'
            : '#555555'};

          text-decoration: none;

          padding: 7px 16px;

          border-radius: 8px;

          transition: all 0.25s ease;

          font-weight: 400;
        }

        /*
        ========================================================
        NAV LINK HOVER
        ========================================================
        */
        .nav-link:hover {

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          /* CHANGED: hover background changes with theme */
          background: ${darkMode
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(0,0,0,0.05)'};
        }

        /*
        ========================================================
        ACTIVE PAGE LINK
        ========================================================
        */
        .nav-link.active {

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          background: rgba(124,106,245,0.18);

          font-weight: 500;
        }

        /*
        ========================================================
        USERNAME SECTION
        ========================================================
        */
        .nav-user {

          font-family: 'DM Sans', sans-serif;

          font-size: 13px;

          /* CHANGED: dynamic user text color */
          color: ${darkMode
            ? 'rgba(255,255,255,0.45)'
            : '#666666'};

          margin-left: 8px;

          padding-left: 16px;

          /* CHANGED: dynamic separator line */
          border-left: ${darkMode
            ? '1px solid rgba(255,255,255,0.1)'
            : '1px solid #dddddd'};
        }

        /*
        ========================================================
        USERNAME HIGHLIGHT
        ========================================================
        */
        .nav-user span {

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          font-weight: 500;
        }

        /*
        ========================================================
        LOGOUT BUTTON
        ========================================================
        */
        .nav-logout {

          font-family: 'DM Sans', sans-serif;

          font-size: 13px;

          background: rgba(220,80,80,0.12);

          color: #ff7070;

          border: 1px solid rgba(220,80,80,0.2);

          padding: 6px 16px;

          border-radius: 8px;

          cursor: pointer;

          margin-left: 10px;

          transition: all 0.25s ease;

          font-weight: 500;
        }

        /*
        ========================================================
        LOGOUT BUTTON HOVER
        ========================================================
        */
        .nav-logout:hover {

          background: rgba(220,80,80,0.22);

          transform: translateY(-1px);
        }

        /*
        ========================================================
        LOGIN / REGISTER LINKS
        ========================================================
        */
        .nav-auth-link {

          font-family: 'DM Sans', sans-serif;

          font-size: 14px;

          color: ${darkMode
            ? 'rgba(255,255,255,0.55)'
            : '#555555'};

          text-decoration: none;

          padding: 7px 16px;

          border-radius: 8px;

          transition: all 0.25s ease;
        }

        /*
        ========================================================
        LOGIN / REGISTER HOVER
        ========================================================
        */
        .nav-auth-link:hover {

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          background: ${darkMode
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(0,0,0,0.05)'};
        }

        /*
        ========================================================
        REGISTER BUTTON
        ========================================================
        */
        .nav-auth-primary {

          background: #7c6af5;

          color: #ffffff !important;

          font-weight: 500;
        }

        .nav-auth-primary:hover {

          background: #6b59e3 !important;
        }

        /*
        ========================================================
        THEME TOGGLE BUTTON
        ========================================================
        */
        .theme-toggle {

          border: none;

          width: 42px;

          height: 42px;

          border-radius: 50%;

          cursor: pointer;

          margin-left: 12px;

          font-size: 18px;

          transition: all 0.4s ease;

          /*
          CHANGED:
          Toggle button background changes
          according to current theme
          */
          background: ${darkMode
            ? '#ffffff'
            : '#111111'};

          /*
          CHANGED:
          Toggle icon color changes
          according to current theme
          */
          color: ${darkMode
            ? '#111111'
            : '#ffffff'};

          /*
          CHANGED:
          Premium shadow in light mode
          */
          box-shadow: ${darkMode
            ? 'none'
            : '0 6px 16px rgba(0,0,0,0.12)'};
        }

        /*
        ========================================================
        TOGGLE BUTTON HOVER EFFECT
        ========================================================
        */
        .theme-toggle:hover {

          /*
          CHANGED:
          Rotation + scaling animation
          */
          transform: rotate(180deg) scale(1.08);

          /*
          CHANGED:
          Dynamic hover glow/shadow
          */
          box-shadow: ${darkMode
            ? '0 0 12px rgba(255,255,255,0.25)'
            : '0 10px 22px rgba(0,0,0,0.18)'};
        }

      `}</style>

      <nav className="nav-root">

        {/* ========================================================
            LOGO / BRAND
        ======================================================== */}
        <Link
          to="/books"
          className="nav-brand"
        >

          <span className="nav-brand-dot"></span>

          Library

        </Link>

        <div className="nav-links">

          {user ? (
            <>

              {/* ========================================================
                  BOOKS PAGE LINK
              ======================================================== */}
              <Link
                to="/books"
                className={`nav-link ${
                  isActive('/books')
                    ? 'active'
                    : ''
                }`}
              >
                Books
              </Link>

              {/* ========================================================
                  BORROW PAGE LINK
              ======================================================== */}
              <Link
                to="/my-borrows"
                className={`nav-link ${
                  isActive('/my-borrows')
                    ? 'active'
                    : ''
                }`}
              >
                My Borrows
              </Link>

              {/* ========================================================
                  ADMIN LINK ONLY FOR ADMINS
              ======================================================== */}
              {user.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className={`nav-link ${
                    isActive('/admin')
                      ? 'active'
                      : ''
                  }`}
                >
                  Admin
                </Link>
              )}

              {/* ========================================================
                  DARK / LIGHT MODE TOGGLE BUTTON
              ======================================================== */}
              <button
                className="theme-toggle"

                /*
                CHANGED:
                Toggles dark/light mode
                */
                onClick={() =>
                  setDarkMode(!darkMode)
                }
              >

                {/* CHANGED:
                    Shows sun in dark mode
                    Shows moon in light mode
                */}
                {darkMode ? '☀' : '🌙'}

              </button>

              {/* ========================================================
                  USERNAME DISPLAY
              ======================================================== */}
              <span className="nav-user">

                Hi, <span>{user.name}</span>

              </span>

              {/* ========================================================
                  LOGOUT BUTTON
              ======================================================== */}
              <button
                onClick={handleLogout}
                className="nav-logout"
              >
                Logout
              </button>

            </>
          ) : (
            <>

              {/* ========================================================
                  LOGIN BUTTON
              ======================================================== */}
              <Link
                to="/login"
                className="nav-auth-link"
              >
                Login
              </Link>

              {/* ========================================================
                  REGISTER BUTTON
              ======================================================== */}
              <Link
                to="/register"
                className={`
                  nav-auth-link
                  nav-auth-primary
                `}
              >
                Register
              </Link>

            </>
          )}

        </div>

      </nav>
    </>
  );
}