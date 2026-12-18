import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { grades } from '../data/curriculum';

const warna = ['orange', 'green', 'blue'];
const emoji = ['🍎', '🚀', '🌟'];

function PilihKelas() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>
          Smart and clever kids, <span style={{ color: 'var(--orange)' }}>ready to fly high!</span>
        </h1>
        <p className="muted">Pilih kelasmu untuk mulai belajar menyusun soal cerita.</p>
        <div className="grid">
          {grades.map((g, i) => (
            <button
              key={g.id}
              className={`tile ${warna[i]}`}
              onClick={() => navigate(`/kelas/${g.number}/level`)}
            >
              <div className="emoji">{emoji[i]}</div>
              <h2>{g.name}</h2>
              <p>Matematika</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default PilihKelas;