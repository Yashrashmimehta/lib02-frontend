import { useState, useEffect } from 'react'; // CHANGED: added useEffect for API call on mount
import api from '../api/axios'; // CHANGED: import axios instance to call Spring Boot backend

export default function AdminBooks() {
  const [books, setBooks] = useState([]); // CHANGED: empty array instead of dummy data
  const [form, setForm] = useState({ title: '', author: '', isbn: '', imageUrl: '', totalCopies: 1 });
  const [loading, setLoading] = useState(true); // CHANGED: loading state while API fetches
  const [added, setAdded] = useState(false);

  // CHANGED: fetches all books from GET /api/books on component mount
  const fetchBooks = async () => {
    try {
      const res = await api.get('/books'); // CHANGED: real backend call instead of dummy data
      setBooks(res.data); // CHANGED: sets real data from DB
    } catch (err) {
      console.error('Failed to fetch books', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(); // CHANGED: runs on page load to get books from backend
  }, []);

  // CHANGED: calls POST /api/books/admin to add a new book to the DB
  const handleAdd = async () => {
    if (!form.title || !form.author) return;
    try {
      await api.post('/books/admin', form); // CHANGED: real API call, sends BookDTO to backend
      fetchBooks(); // CHANGED: re-fetches from backend to show updated list
      setForm({ title: '', author: '', isbn: '', imageUrl: '', totalCopies: 1 });
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (err) {
      console.error('Failed to add book', err);
    }
  };

  // CHANGED: calls DELETE /api/books/admin/{id} to remove the book from DB
  const handleDelete = async (id) => {
    try {
      await api.delete(`/books/admin/${id}`); // CHANGED: real API call instead of local filter
      fetchBooks(); // CHANGED: re-fetches from backend to show updated list
    } catch (err) {
      console.error('Failed to delete book', err);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500&display=swap');
        .admin-page { min-height: 100vh; background: #0f0f1a; padding: 56px 40px 80px; font-family: 'DM Sans', sans-serif; }
        .admin-inner { max-width: 1000px; margin: 0 auto; }
        .admin-hero { margin-bottom: 40px; }
        .admin-hero h1 { font-family: 'Playfair Display', serif; font-size: 36px; color: #fff; margin: 0 0 8px; }
        .admin-hero p { color: rgba(255,255,255,0.35); font-size: 14px; margin: 0; }
        .admin-layout { display: grid; grid-template-columns: 340px 1fr; gap: 28px; align-items: start; }
        .add-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; position: sticky; top: 88px; }
        .add-card h2 { font-family: 'Playfair Display', serif; font-size: 20px; color: #fff; margin: 0 0 22px; }
        .field { margin-bottom: 14px; }
        .field label { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px; color: rgba(255,255,255,0.35); margin-bottom: 7px; }
        .field input { width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 10px 14px; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; transition: border-color 0.18s; box-sizing: border-box; }
        .field input:focus { border-color: rgba(124,106,245,0.5); background: rgba(124,106,245,0.05); }
        .field input::placeholder { color: rgba(255,255,255,0.2); }
        .btn-add { width: 100%; background: #7c6af5; color: #fff; border: none; padding: 12px; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; margin-top: 6px; transition: background 0.18s; }
        .btn-add:hover { background: #6b59e3; }
        .btn-add:disabled { opacity: 0.4; cursor: not-allowed; }
        .success-toast { margin-top: 12px; background: rgba(90,202,165,0.1); border: 1px solid rgba(90,202,165,0.2); color: #5acaa5; border-radius: 8px; padding: 10px 14px; font-size: 13px; text-align: center; }
        .books-list-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .books-list-header h2 { font-family: 'Playfair Display', serif; font-size: 22px; color: #fff; margin: 0; }
        .count-badge { background: rgba(124,106,245,0.15); color: #a99ff9; border: 1px solid rgba(124,106,245,0.2); border-radius: 20px; padding: 4px 12px; font-size: 12px; font-weight: 500; }
        .book-row { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 18px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 10px; transition: border-color 0.2s, background 0.2s; }
        .book-row:hover { border-color: rgba(255,255,255,0.13); background: rgba(255,255,255,0.06); }
        .book-row-title { font-size: 15px; font-weight: 500; color: #fff; margin: 0 0 4px; }
        .book-row-meta { font-size: 12px; color: rgba(255,255,255,0.35); margin: 0; }
        .book-row-right { display: flex; align-items: center; gap: 14px; flex-shrink: 0; }
        .copy-info { text-align: right; }
        .copy-num { font-size: 18px; font-weight: 600; color: #fff; line-height: 1; }
        .copy-label { font-size: 11px; color: rgba(255,255,255,0.3); }
        .btn-delete { background: rgba(224,92,92,0.1); color: #e05c5c; border: 1px solid rgba(224,92,92,0.18); padding: 7px 16px; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.18s; }
        .btn-delete:hover { background: rgba(224,92,92,0.2); color: #fff; }
        .loading { color: rgba(255,255,255,0.25); font-size: 14px; padding: 60px 0; text-align: center; }
        .empty { color: rgba(255,255,255,0.25); font-size: 14px; padding: 40px 0; text-align: center; }
        @media (max-width: 700px) { .admin-layout { grid-template-columns: 1fr; } .add-card { position: static; } }
      `}</style>

      <div className="admin-page">
        <div className="admin-inner">
          <div className="admin-hero">
            <h1>Admin Panel</h1>
            <p>Manage the library's book collection</p>
          </div>

          <div className="admin-layout">
            {/* Add Book Form — sends to POST /api/books/admin */}
            <div className="add-card">
              <h2>Add New Book</h2>
              <div className="field">
                <label>Title</label>
                <input placeholder="e.g. The Alchemist" value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="field">
                <label>Author</label>
                <input placeholder="e.g. Paulo Coelho" value={form.author}
                  onChange={e => setForm({ ...form, author: e.target.value })} />
              </div>
              <div className="field">
                <label>ISBN</label>
                <input placeholder="978-..." value={form.isbn}
                  onChange={e => setForm({ ...form, isbn: e.target.value })} />
              </div>
              <div className="field">
                <label>Image URL</label>
                <input placeholder="e.g. https://example.com/book.jpg" value={form.imageUrl}
                  onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
              </div>
              <div className="field">
                <label>Total Copies</label>
                <input type="number" min="1" value={form.totalCopies}
                  onChange={e => setForm({ ...form, totalCopies: parseInt(e.target.value) || 1 })} />
              </div>
              {/* CHANGED: onClick calls real POST /api/books/admin instead of local state update */}
              <button className="btn-add"
                disabled={!form.title || !form.author}
                onClick={handleAdd}>
                Add Book
              </button>
              {added && <div className="success-toast">Book added successfully!</div>}
            </div>

            {/* Books list — loaded from GET /api/books */}
            <div>
              <div className="books-list-header">
                <h2>All Books</h2>
                {/* CHANGED: count comes from real DB data */}
                <span className="count-badge">{books.length} books</span>
              </div>

              {/* CHANGED: shows loading text while waiting for backend */}
              {loading && <div className="loading">Loading books...</div>}

              {!loading && books.length === 0 && (
                <div className="empty">No books in the library yet.</div>
              )}

              {/* CHANGED: maps over real books from DB, each delete calls DELETE /api/books/admin/{id} */}
              {books.map(book => (
                <div key={book.id} className="book-row">
                  <div>
                    {/* CHANGED: book.title and book.author come from BookDTO returned by backend */}
                    <p className="book-row-title">{book.title}</p>
                    <p className="book-row-meta">by {book.author}</p>
                  </div>
                  <div className="book-row-right">
                    <div className="copy-info">
                      {/* CHANGED: book.availableCopies and book.totalCopies come from BookDTO */}
                      <div className="copy-num">{book.availableCopies}/{book.totalCopies}</div>
                      <div className="copy-label">copies</div>
                    </div>
                    <button className="btn-delete" onClick={() => handleDelete(book.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}