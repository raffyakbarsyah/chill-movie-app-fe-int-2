import { useState } from 'react';
import { Star, Pencil, Trash2, Plus, X, Check } from 'lucide-react';

const INITIAL_REVIEWS = [
  { id: 1, movieTitle: "Don't Look Up", reviewer: "Raffy", rating: 5, comment: "Film yang sangat mengena! Satir cerdas tentang bagaimana manusia mengabaikan bencana besar. Leonardo DiCaprio tampil luar biasa.", date: "2026-02-10" },
  { id: 2, movieTitle: "All of Us Are Dead", reviewer: "Raffy", rating: 4, comment: "Series zombie Korea yang menegangkan! Alur cerita cepat dan karakter-karakternya terasa nyata.", date: "2026-02-18" },
  { id: 3, movieTitle: "Blue Lock", reviewer: "Raffy", rating: 5, comment: "Anime sepak bola terbaik! Konsep Blue Lock sangat unik dan berbeda dari anime olahraga lainnya.", date: "2026-02-25" },
  { id: 4, movieTitle: "A Man Called Otto", reviewer: "Raffy", rating: 4, comment: "Film yang hangat dan menyentuh hati. Tom Hanks tampil sempurna sebagai Otto yang menyebalkan tapi baik hati.", date: "2026-03-01" },
  { id: 5, movieTitle: "Squid Game", reviewer: "Raffy", rating: 5, comment: "Serial Korea yang luar biasa! Konsep permainan anak-anak dipadukan dengan survival game sangat kreatif dan mencekam.", date: "2026-03-02" },
];

const StarRating = ({ rating, onRate, readonly = false }) => {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={`transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer'} ${
            star <= (readonly ? rating : hovered || rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-600'
          }`}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          onClick={() => !readonly && onRate && onRate(star)}
        />
      ))}
    </div>
  );
};

const ReviewForm = ({ initial = {}, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    movieTitle: initial.movieTitle || '',
    reviewer: initial.reviewer || '',
    rating: initial.rating || 0,
    comment: initial.comment || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.movieTitle || !form.reviewer || !form.rating || !form.comment) {
      alert('Semua field wajib diisi!');
      return;
    }
    onSubmit(form);
  };

  const inputClass =
    'w-full bg-[#111315] border border-[#2e3135] text-white text-sm rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 transition-colors placeholder-gray-600 font-[inherit]';

  return (
    <div className="bg-[#16191c] border border-[#2e3135] rounded-xl p-5 flex flex-col gap-4">
      <p className="text-white font-semibold text-sm">{initial.id ? 'Edit Ulasan' : 'Tulis Ulasan Baru'}</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 mb-1.5 block">Judul Film</label>
          <input name="movieTitle" value={form.movieTitle} onChange={handleChange} placeholder="Cth: Don't Look Up" className={inputClass} />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1.5 block">Nama Reviewer</label>
          <input name="reviewer" value={form.reviewer} onChange={handleChange} placeholder="Nama kamu" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="text-xs text-gray-500 mb-1.5 block">Rating</label>
        <div className="flex items-center gap-2">
          <StarRating rating={form.rating} onRate={(r) => setForm({ ...form, rating: r })} />
          {form.rating > 0 && <span className="text-xs text-gray-500">{form.rating}/5</span>}
        </div>
      </div>
      <div>
        <label className="text-xs text-gray-500 mb-1.5 block">Ulasan</label>
        <textarea name="comment" value={form.comment} onChange={handleChange} placeholder="Tulis ulasanmu di sini..." rows={3} className={`${inputClass} resize-none`} />
      </div>
      <div className="flex gap-2 justify-end pt-1">
        <button
          onClick={onCancel}
          style={{ border: 'none', outline: 'none', whiteSpace: 'nowrap', lineHeight: '1' }}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm text-white font-bold bg-gray-700 hover:bg-gray-600 transition-colors shrink-0"
        >
          <X size={13} strokeWidth={2.5} />
          <span>Batal</span>
        </button>
        <button
          onClick={handleSubmit}
          style={{ border: 'none', outline: 'none', whiteSpace: 'nowrap', lineHeight: '1' }}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm text-white font-bold bg-blue-600 hover:bg-blue-700 transition-colors shrink-0"
        >
          <Check size={13} strokeWidth={2.5} />
          <span>Simpan</span>
        </button>
      </div>
    </div>
  );
};

const ReviewCard = ({ review, onEdit, onDelete }) => {
  return (
    <div className="bg-[#16191c] border border-[#2e3135] rounded-xl p-4 flex flex-col gap-3 hover:border-[#3a3f45] transition-colors h-full">
      <h4 className="text-white font-semibold text-sm leading-snug">{review.movieTitle}</h4>
      <StarRating rating={review.rating} readonly />
      <p className="text-gray-400 text-xs leading-relaxed flex-1">{review.comment}</p>
      <div className="flex items-center justify-between border-t border-[#2e3135] pt-2">
        <span className="text-gray-500 text-xs">{review.reviewer}</span>
        <span className="text-gray-600 text-xs">{review.date}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(review)}
          style={{ border: 'none', outline: 'none', whiteSpace: 'nowrap', lineHeight: '1' }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-white font-bold text-xs bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          <Pencil size={12} strokeWidth={2.5} />
          <span>Edit</span>
        </button>
        <button
          onClick={() => onDelete(review.id)}
          style={{ border: 'none', outline: 'none', whiteSpace: 'nowrap', lineHeight: '1' }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-white font-bold text-xs bg-red-600 hover:bg-red-700 transition-colors"
        >
          <Trash2 size={12} strokeWidth={2.5} />
          <span>Hapus</span>
        </button>
      </div>
    </div>
  );
};

const MovieReview = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);

  const handleAdd = (form) => {
    setReviews([{ ...form, id: Date.now(), date: new Date().toISOString().split('T')[0] }, ...reviews]);
    setShowForm(false);
  };

  const handleUpdate = (form) => {
    setReviews(reviews.map((r) => (r.id === editingReview.id ? { ...r, ...form } : r)));
    setEditingReview(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus ulasan ini?')) setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div className="mb-8!">
      <div className="flex items-center justify-between mb-6!">
        <h2 className="text-3xl bold text-white">Ulasan Film</h2>
        {!showForm && !editingReview && (
          <button
            onClick={() => setShowForm(true)}
            style={{ border: 'none', outline: 'none', whiteSpace: 'nowrap', lineHeight: '1' }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-bold bg-blue-600 hover:bg-blue-700 transition-colors shrink-0"
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>Tulis Ulasan</span>
          </button>
        )}
      </div>

      {(showForm || editingReview) && (
        <div className="mb-4 mx-8!">
          <ReviewForm
            initial={editingReview || {}}
            onSubmit={editingReview ? handleUpdate : handleAdd}
            onCancel={() => { setShowForm(false); setEditingReview(null); }}
          />
        </div>
      )}

      <div className="mx-8!">
        {reviews.length === 0 ? (
          <p className="text-gray-600 text-sm text-center py-10">Belum ada ulasan. Jadilah yang pertama menulis!</p>
        ) : (
          <div className="review-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} onEdit={setEditingReview} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieReview;
