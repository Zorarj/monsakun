import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  getUser,
  adminGetQuestions,
  adminCreateQuestion,
  adminDeleteQuestion,
} from '../services/api';

const FORM_KOSONG = {
  grade: '4',
  level: '1',
  instruction: '',
  hint: '',
  explanation: '',
};

function Admin() {
  const user = getUser();

  const [questions, setQuestions] = useState([]);
  const [filterGrade, setFilterGrade] = useState('4');
  const [filterLevel, setFilterLevel] = useState('1');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(FORM_KOSONG);
  const [cards, setCards] = useState([
    { card_text: '', is_distractor: false },
    { card_text: '', is_distractor: false },
  ]);
  const [combos, setCombos] = useState(['']); // contoh isi: "1,2,3"
  const [saving, setSaving] = useState(false);

  function loadQuestions() {
    setError('');
    adminGetQuestions(filterGrade, filterLevel)
      .then(setQuestions)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadQuestions();
  }, [filterGrade, filterLevel]);

  if (!user || user.role !== 'admin') {
    return (
      <>
        <Navbar />
        <div className="container">
          <p className="error">Halaman ini hanya untuk admin. Silakan login sebagai admin.</p>
          <Link to="/">Ke halaman login</Link>
        </div>
      </>
    );
  }

  function setField(name, value) {
    setForm({ ...form, [name]: value });
  }

  // ----- kartu -----
  function changeCard(i, changes) {
    setCards(cards.map((c, idx) => (idx === i ? { ...c, ...changes } : c)));
  }
  function addCard() {
    setCards([...cards, { card_text: '', is_distractor: false }]);
  }
  function removeCard(i) {
    setCards(cards.filter((_, idx) => idx !== i));
  }

  // ----- kombinasi jawaban -----
  function changeCombo(i, value) {
    setCombos(combos.map((c, idx) => (idx === i ? value : c)));
  }
  function addCombo() {
    setCombos([...combos, '']);
  }
  function removeCombo(i) {
    setCombos(combos.filter((_, idx) => idx !== i));
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    // "1,2,3" (nomor kartu mulai 1) diubah menjadi [0,1,2] (indeks mulai 0)
    const correct_combinations = combos
      .filter((c) => c.trim() !== '')
      .map((c) => ({
        card_indices: c.split(',').map((n) => Number(n.trim()) - 1),
      }));

    setSaving(true);
    try {
      await adminCreateQuestion({
        grade: Number(form.grade),
        level: Number(form.level),
        instruction: form.instruction,
        hint: form.hint || null,
        explanation: form.explanation || null,
        cards,
        correct_combinations,
      });
      setMessage('Soal berhasil ditambahkan.');
      setForm({ ...FORM_KOSONG, grade: form.grade, level: form.level });
      setCards([
        { card_text: '', is_distractor: false },
        { card_text: '', is_distractor: false },
      ]);
      setCombos(['']);
      setShowForm(false);
      setFilterGrade(form.grade);
      setFilterLevel(form.level);
      loadQuestions();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Yakin hapus soal ini?')) return;
    setError('');
    setMessage('');
    try {
      await adminDeleteQuestion(id);
      setMessage('Soal berhasil dihapus.');
      loadQuestions();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Panel Admin / Guru</h1>

        {error && <p className="error">{error}</p>}
        {message && <p style={{ color: 'var(--green)', fontWeight: 700 }}>{message}</p>}

        <div className="panel">
          <h3>Daftar soal</h3>
          <div className="row">
            <select value={filterGrade} onChange={(e) => setFilterGrade(e.target.value)}>
              <option value="4">Kelas 4</option>
              <option value="5">Kelas 5</option>
              <option value="6">Kelas 6</option>
            </select>
            <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
              <option value="1">Level 1</option>
              <option value="2">Level 2</option>
              <option value="3">Level 3</option>
            </select>
            <button className="btn btn-small" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Tutup form' : '+ Tambah soal'}
            </button>
          </div>

          <p className="muted">Jumlah soal: {questions.length}</p>

          {questions.map((q) => (
            <div className="admin-item" key={q.id}>
              <div>
                <b>#{q.id}</b> {q.instruction}
              </div>
              <button className="btn btn-red btn-small" onClick={() => handleDelete(q.id)}>
                Hapus
              </button>
            </div>
          ))}
        </div>

        {showForm && (
          <form className="panel" onSubmit={handleSave}>
            <h3>Tambah soal baru</h3>

            <div className="row">
              <select value={form.grade} onChange={(e) => setField('grade', e.target.value)}>
                <option value="4">Kelas 4</option>
                <option value="5">Kelas 5</option>
                <option value="6">Kelas 6</option>
              </select>
              <select value={form.level} onChange={(e) => setField('level', e.target.value)}>
                <option value="1">Level 1</option>
                <option value="2">Level 2</option>
                <option value="3">Level 3</option>
              </select>
            </div>

            <div className="field">
              <label>Instruksi soal</label>
              <textarea
                rows="2"
                value={form.instruction}
                onChange={(e) => setField('instruction', e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Petunjuk (opsional)</label>
              <input value={form.hint} onChange={(e) => setField('hint', e.target.value)} />
            </div>
            <div className="field">
              <label>Pembahasan (opsional)</label>
              <textarea
                rows="2"
                value={form.explanation}
                onChange={(e) => setField('explanation', e.target.value)}
              />
            </div>

            <h3>Kartu kalimat</h3>
            {cards.map((c, i) => (
              <div className="row" key={i}>
                <b>{i + 1}.</b>
                <input
                  type="text"
                  placeholder="Isi kalimat"
                  value={c.card_text}
                  onChange={(e) => changeCard(i, { card_text: e.target.value })}
                  required
                />
                <label>
                  <input
                    type="checkbox"
                    checked={c.is_distractor}
                    onChange={(e) => changeCard(i, { is_distractor: e.target.checked })}
                  />{' '}
                  Pengecoh
                </label>
                {cards.length > 2 && (
                  <button type="button" className="btn btn-red btn-small" onClick={() => removeCard(i)}>
                    X
                  </button>
                )}
              </div>
            ))}
            <button type="button" className="btn btn-outline btn-small" onClick={addCard}>
              + Tambah kartu
            </button>

            <h3 style={{ marginTop: 20 }}>Susunan jawaban benar</h3>
            <p className="muted">
              Tulis nomor kartu sesuai urutan, dipisah koma. Contoh: <b>1,2,3</b>. Boleh lebih dari
              satu susunan benar.
            </p>
            {combos.map((c, i) => (
              <div className="row" key={i}>
                <input
                  type="text"
                  placeholder="Contoh: 1,2,3"
                  value={c}
                  onChange={(e) => changeCombo(i, e.target.value)}
                />
                {combos.length > 1 && (
                  <button type="button" className="btn btn-red btn-small" onClick={() => removeCombo(i)}>
                    X
                  </button>
                )}
              </div>
            ))}
            <button type="button" className="btn btn-outline btn-small" onClick={addCombo}>
              + Tambah susunan benar
            </button>

            <div className="actions">
              <button className="btn" type="submit" disabled={saving}>
                {saving ? 'Menyimpan...' : 'Simpan soal'}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

export default Admin;