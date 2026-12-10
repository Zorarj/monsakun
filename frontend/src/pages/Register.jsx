import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, saveSession } from '../services/api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gradeId, setGradeId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await registerUser({
        name,
        email,
        password,
        grade_id: gradeId || null,
      });
      saveSession(data);
      navigate('/kelas');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Daftar Akun Siswa</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password (minimal 6 karakter)</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Kelas</label>
          <select value={gradeId} onChange={(e) => setGradeId(e.target.value)}>
            <option value="">Pilih nanti</option>
            <option value="1">Kelas 4</option>
            <option value="2">Kelas 5</option>
            <option value="3">Kelas 6</option>
          </select>
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Memproses...' : 'Daftar'}
        </button>
      </form>
      <p>
        Sudah punya akun? <Link to="/">Masuk</Link>
      </p>
    </div>
  );
}

export default Register;