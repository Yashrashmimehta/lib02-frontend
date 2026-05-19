import { useState, useEffect } from 'react'; // CHANGED: added useEffect for API call on mount
import api from '../api/axios'; // CHANGED: import axios instance to call Spring Boot backend

export default function MyBorrows() {
  const [borrows, setBorrows] = useState([]); // CHANGED: empty array instead of dummy data
  const [loading, setLoading] = useState(true); // CHANGED: loading state while API fetches

  const userId = 1; // CHANGED: hardcoded for now — replace with real user id from AuthContext later

  // CHANGED: fetches real borrow records from GET /api/borrow/user/{userId}
  const fetchBorrows = async () => {
    try {
      const res = await api.get(`/borrow/user/${userId}`); // CHANGED: real backend call
      setBorrows(res.data); // CHANGED: sets real data from DB instead of dummy array
    } catch (err) {
      console.error('Failed to fetch borrows', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBorrows(); // CHANGED: runs on page load to get data from backend
  }, []);

  // CHANGED: calls PUT /api/borrow/return/{id} to mark book as returned in DB
  const handleReturn = async (id) => {
    try {
      await api.put(`/borrow/return/${id}`); // CHANGED: real API call instead of local state flip
      fetchBorrows(); // CHANGED: re-fetches from backend to show updated list
    } catch (err) {
      console.error('Failed to return book', err);
    }
  };

  const active = borrows.filter(b => !b.returned);
  const returned = borrows.filter(b => b.returned);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500&display=swap');
        .borrows-page { min-height: 100vh; background: #0f0f1a; padding: 56px 40px 80px; font-family: 'DM Sans', sans-serif; max-width: 780px; margin: 0 auto; }
        .borrows-hero { margin-bottom: 40px; }
        .borrows-hero h1 { font-family: 'Playfair Display', serif; font-size: 36px; color: #fff; margin: 0 0 8px; }
        .borrows-hero p { color: rgba(255,255,255,0.35); font-size: 14px; margin: 0; }
        .stats-row { display: flex; gap: 14px; margin-bottom: 40px; }
        .stat-card { flex: 1; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 20px 24px; }
        .stat-num { font-size: 32px; font-weight: 600; color: #fff; font-family: 'Playfair Display', serif; line-height: 1; margin-bottom: 6px; }
        .stat-label { font-size: 12px; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: 0.8px; }
        .section-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.3); margin-bottom: 14px; font-weight: 500; }
        .borrow-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 22px 24px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 20px; transition: border-color 0.2s; }
        .borrow-card:hover { border-color: rgba(255,255,255,0.14); }
        .borrow-card.done { opacity: 0.5; }
        .borrow-title { font-size: 16px; font-weight: 500; color: #fff; margin: 0 0 6px; }
        .borrow-dates { font-size: 12px; color: rgba(255,255,255,0.35); margin: 0; }
        .borrow-dates span { color: rgba(255,255,255,0.55); }
        .borrow-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .badge { font-size: 12px; font-weight: 500; padding: 5px 12px; border-radius: 20px; }
        .badge-active { background: rgba(245,133,106,0.15); color: #f5856a; border: 1px solid rgba(245,133,106,0.2); }
        .badge-done { background: rgba(90,202,165,0.1); color: #5acaa5; border: 1px solid rgba(90,202,165,0.15); }
        .btn-return { background: rgba(245,133,106,0.12); color: #f5856a; border: 1px solid rgba(245,133,106,0.22); padding: 8px 18px; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.18s; white-space: nowrap; }
        .btn-return:hover { background: rgba(245,133,106,0.22); color: #fff; }
        .empty { color: rgba(255,255,255,0.25); font-size: 14px; padding: 28px 0; text-align: center; }
        .loading { color: rgba(255,255,255,0.25); font-size: 14px; padding: 80px 0; text-align: center; }
        .section-gap { margin-top: 36px; }
      `}</style>

      <div className="borrows-page">
        <div className="borrows-hero">
          <h1>My Borrows</h1>
          <p>Track your borrowed and returned books</p>
        </div>

        {/* CHANGED: shows spinner text while waiting for backend response */}
        {loading ? (
          <div className="loading">Loading your borrows...</div>
        ) : (
          <>
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-num" style={{ color: '#f5856a' }}>{active.length}</div>
                <div className="stat-label">Currently Borrowed</div>
              </div>
              <div className="stat-card">
                <div className="stat-num" style={{ color: '#5acaa5' }}>{returned.length}</div>
                <div className="stat-label">Returned</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{borrows.length}</div>
                <div className="stat-label">Total Borrows</div>
              </div>
            </div>

            <div className="section-label">Active</div>
            {active.length === 0 && <div className="empty">No active borrows right now.</div>}
            {active.map(b => (
              <div key={b.id} className="borrow-card">
                <div>
                  {/* CHANGED: b.bookTitle comes from BorrowDTO returned by backend */}
                  <p className="borrow-title">{b.bookTitle}</p>
                  {/* CHANGED: b.borrowDate and b.returnDate come from BorrowDTO */}
                  <p className="borrow-dates">
                    Borrowed <span>{b.borrowDate}</span> · Due <span>{b.returnDate}</span>
                  </p>
                </div>
                <div className="borrow-right">
                  <span className="badge badge-active">Active</span>
                  <button className="btn-return" onClick={() => handleReturn(b.id)}>
                    Return
                  </button>
                </div>
              </div>
            ))}

            <div className="section-gap">
              <div className="section-label">Returned</div>
              {returned.length === 0 && <div className="empty">No returned books yet.</div>}
              {returned.map(b => (
                <div key={b.id} className="borrow-card done">
                  <div>
                    <p className="borrow-title">{b.bookTitle}</p>
                    <p className="borrow-dates">
                      Borrowed <span>{b.borrowDate}</span> · Returned <span>{b.returnDate}</span>
                    </p>
                  </div>
                  <div className="borrow-right">
                    <span className="badge badge-done">Returned</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}