import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { levels } from '../data/curriculum';

const warna = ['yellow', 'orange', 'green'];

function PilihLevel() {
  const { grade } = useParams();
  const navigate = useNavigate();
  const daftarLevel = levels[grade] || [];

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Kelas {grade}: Pilih Level</h1>
        {daftarLevel.length === 0 && <p>Kelas tidak ditemukan.</p>}
        <div className="grid">
          {daftarLevel.map((lv, i) => (
            <button
              key={lv.number}
              className={`tile ${warna[i % 3]}`}
              onClick={() => navigate(`/main/${grade}/${lv.number}`)}
            >
              <div className="emoji">⭐</div>
              <h2>Level {lv.number}</h2>
              <p>{lv.title}</p>
            </button>
          ))}
        </div>
        <p>
          <Link to="/kelas">← Kembali pilih kelas</Link>
        </p>
      </div>
    </>
  );
}

export default PilihLevel;