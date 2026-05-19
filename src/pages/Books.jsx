import { useState, useEffect } from 'react';
import api from '../api/axios';

const COLORS = [
  '#7c6af5',
  '#f5856a',
  '#5acaa5',
  '#f5c842',
  '#e05c8a',
  '#4ab3f4',
  '#a0d468',
  '#f4a742'
];

// CHANGED: added darkMode prop for theme switching
export default function Books({ darkMode }) {

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const userId = 1;

  const fetchBooks = async () => {

    try {

      const res = await api.get('/books');

      setBooks(res.data);

    } catch (err) {

      console.error('Failed to fetch books', err);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSearch = async () => {

    if (!search.trim()) {

      fetchBooks();

      return;
    }

    try {

      const res =
        await api.get(`/books/search?title=${search}`);

      setBooks(res.data);

    } catch (err) {

      console.error('Search failed', err);
    }
  };

  const handleReset = () => {

    setSearch('');

    setMsg('');

    fetchBooks();
  };

  const handleBorrow = async (bookId) => {

    const book =
      books.find(b => b.id === bookId);

    try {

      await api.post(`/borrow/${userId}/${bookId}`);

      setMsg(
        `"${book.title}" borrowed successfully!`
      );

      fetchBooks();

      setTimeout(() => setMsg(''), 3500);

    } catch {

      setMsg(
        'Could not borrow book. Try again.'
      );

      setTimeout(() => setMsg(''), 3000);
    }
  };

  return (
    <>
      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500&display=swap');

        .books-page {

          min-height: 100vh;

          padding: 56px 40px 80px;

          font-family: 'DM Sans', sans-serif;

          transition: all 0.35s ease;
        }

        .books-hero {

          text-align: center;

          margin-bottom: 48px;
        }

        .books-hero h1 {

          font-family: 'Playfair Display', serif;

          font-size: 42px;

          /* CHANGED: dynamic heading color */
          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          margin: 0 0 10px;

          letter-spacing: -0.5px;

          transition: all 0.35s ease;
        }

        .books-hero p {

          /* CHANGED: dynamic subtitle color */
          color: ${darkMode
            ? 'rgba(255,255,255,0.45)'
            : '#666666'};

          font-size: 15px;

          margin: 0;

          transition: all 0.35s ease;
        }

        .search-bar {

          display: flex;

          align-items: center;

          gap: 10px;

          max-width: 520px;

          margin: 0 auto 48px;

          /* CHANGED: dynamic search background */
          background: ${darkMode
            ? 'rgba(255,255,255,0.05)'
            : '#ffffff'};

          border: ${darkMode
            ? '1px solid rgba(255,255,255,0.1)'
            : '1px solid #e5e5e5'};

          border-radius: 14px;

          padding: 6px 6px 6px 20px;

          transition: all 0.35s ease;

          /* CHANGED: shadow in white mode */
          box-shadow: ${darkMode
            ? 'none'
            : '0 4px 14px rgba(0,0,0,0.06)'};
        }

        .search-bar input {

          flex: 1;

          background: transparent;

          border: none;

          outline: none;

          /* CHANGED: dynamic input text color */
          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          font-size: 14px;

          font-family: 'DM Sans', sans-serif;
        }

        .search-bar input::placeholder {

          /* CHANGED: dynamic placeholder color */
          color: ${darkMode
            ? 'rgba(255,255,255,0.28)'
            : '#888888'};
        }

        .btn-search {

          background: #7c6af5;

          color: #ffffff;

          border: none;

          padding: 9px 22px;

          border-radius: 10px;

          font-family: 'DM Sans', sans-serif;

          font-size: 14px;

          font-weight: 500;

          cursor: pointer;

          transition: all 0.25s ease;
        }

        .btn-search:hover {

          background: #6b59e3;

          transform: translateY(-1px);
        }

        /* CHANGED: clear button styling */
        .btn-reset {

          background: transparent;

          color: ${darkMode
            ? 'rgba(255,255,255,0.55)'
            : '#555555'};

          border: none;

          padding: 9px 14px;

          border-radius: 10px;

          cursor: pointer;

          font-family: 'DM Sans', sans-serif;

          font-size: 13px;

          transition: all 0.25s ease;
        }

        .btn-reset:hover {

          background: ${darkMode
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(0,0,0,0.05)'};

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};
        }

        .books-grid {

          display: grid;

          grid-template-columns:
            repeat(auto-fill, minmax(240px, 1fr));

          gap: 20px;

          max-width: 1200px;

          margin: 0 auto;
        }

        .book-card {

          border-radius: 16px;

          padding: 18px;

          display: flex;

          flex-direction: column;

          gap: 10px;

          position: relative;

          overflow: hidden;

          transition: all 0.35s ease;
        }

        .book-card::before {

          content: '';

          position: absolute;

          top: 0;

          left: 0;

          right: 0;

          height: 3px;

          background: var(--accent);

          border-radius: 16px 16px 0 0;
        }

        .book-image {

          width: 100%;

          height: 320px;

          object-fit: cover;

          border-radius: 12px;

          margin-bottom: 8px;
        }

        .book-title {

          font-size: 17px;

          font-weight: 600;

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          margin: 0;

          line-height: 1.4;
        }

        .book-author {

          font-size: 14px;

          color: ${darkMode
            ? 'rgba(255,255,255,0.55)'
            : '#666666'};

          margin: 0;
        }

        .book-isbn {

          font-size: 11px;

          color: ${darkMode
            ? 'rgba(255,255,255,0.25)'
            : '#888888'};

          font-family: monospace;

          margin: 0;
        }

        .book-availability {

          display: flex;

          align-items: center;

          gap: 8px;

          margin-top: 6px;
        }

        .avail-dot {

          width: 8px;

          height: 8px;

          border-radius: 50%;
        }

        .avail-text {

          font-size: 12px;

          color: ${darkMode
            ? 'rgba(255,255,255,0.45)'
            : '#666666'};
        }

        .avail-count {

          color: ${darkMode
            ? '#ffffff'
            : '#111111'};

          font-weight: 600;
        }

        .btn-borrow {

          margin-top: auto;

          padding: 11px;

          border: none;

          border-radius: 10px;

          font-family: 'DM Sans', sans-serif;

          font-size: 13px;

          font-weight: 500;

          cursor: pointer;

          transition: all 0.25s ease;

          background: rgba(124,106,245,0.15);

          color: #7c6af5;

          border: 1px solid rgba(124,106,245,0.25);
        }

        .btn-borrow:hover {

          background: rgba(124,106,245,0.28);

          color: #ffffff;

          transform: translateY(-2px);
        }

      `}</style>

      {/* CHANGED: dynamic page background */}
      <div
        className="books-page"
        style={{
          background: darkMode
            ? '#0f0f1a'
            : '#f5f5f7',

          transition: 'all 0.35s ease'
        }}
      >

        <div className="books-hero">

          <h1>Browse the Collection</h1>

          <p>
            {books.length} books in the library
          </p>

        </div>

        <div className="search-bar">

          <input
            placeholder="Search by title..."
            value={search}
            onChange={e =>
              setSearch(e.target.value)
            }
            onKeyDown={e =>
              e.key === 'Enter' &&
              handleSearch()
            }
          />

          <button
            className="btn-reset"
            onClick={handleReset}
          >
            Clear
          </button>

          <button
            className="btn-search"
            onClick={handleSearch}
          >
            Search
          </button>

        </div>

        {msg && <div className="toast">{msg}</div>}

        <div className="books-grid">

          {books.map((book, i) => {

            const accent =
              COLORS[i % COLORS.length];

            const available =
              book.availableCopies > 0;

            return (
              <div
                key={book.id}

                className="book-card"

                /* CHANGED: dynamic card theme */
                style={{
                  '--accent': accent,

                  background: darkMode
                    ? 'rgba(255,255,255,0.04)'
                    : '#ffffff',

                  border: darkMode
                    ? '1px solid rgba(255,255,255,0.08)'
                    : '1px solid #ececec',

                  boxShadow: darkMode
                    ? 'none'
                    : '0 6px 18px rgba(0,0,0,0.08)'
                }}

                /* CHANGED: hover animation */
                onMouseEnter={(e) => {

                  if (!darkMode) {

                    e.currentTarget.style.boxShadow =
                      '0 14px 34px rgba(0,0,0,0.14)';
                  }

                  e.currentTarget.style.transform =
                    'translateY(-6px)';
                }}

                onMouseLeave={(e) => {

                  if (!darkMode) {

                    e.currentTarget.style.boxShadow =
                      '0 6px 18px rgba(0,0,0,0.08)';
                  }

                  e.currentTarget.style.transform =
                    'translateY(0px)';
                }}
              >

                <img
                  src={book.imageUrl}
                  alt={book.title}
                  className="book-image"
                />

                <p className="book-title">
                  {book.title}
                </p>

                <p className="book-author">
                  {book.author}
                </p>

                <p className="book-isbn">
                  {book.isbn}
                </p>

                <div className="book-availability">

                  <div
                    className="avail-dot"
                    style={{
                      background: available
                        ? '#5acaa5'
                        : '#e05c5c'
                    }}
                  ></div>

                  <span className="avail-text">

                    <span className="avail-count">
                      {book.availableCopies}
                    </span>

                    {' '} / {book.totalCopies}
                    {' '}copies available

                  </span>

                </div>

                <button
                  className={`btn-borrow ${
                    !available
                      ? 'unavailable'
                      : ''
                  }`}

                  disabled={!available}

                  onClick={() =>
                    available &&
                    handleBorrow(book.id)
                  }
                >
                  {available
                    ? 'Borrow this book'
                    : 'Currently unavailable'}
                </button>

              </div>
            );
          })}

        </div>

      </div>
    </>
  );
}