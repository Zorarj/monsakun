import { useParams, Link } from 'react-router-dom';
import { levels } from '../data/curriculum';

function PilihLevel() {
    const { grade } = useParams(); // dibaca dari alamat: /kelas/4/level
    const daftarLevel = levels[grade] || [];

    return (
    <div>
        <h1>Kelas {grade}: Pilih Level</h1>
        {daftarLevel.length === 0 && <p>Kelas tidak ditemukan.</p>}
        {daftarLevel.map((lv) => (
        <div key={lv.number}>
            <Link to={`/main/${grade}/${lv.number}`}>
            Level {lv.number}: {lv.title}
            </Link>
        </div>
        ))}
        <p>
        <Link to="/kelas">Kembali pilih kelas</Link>
        </p>
    </div>
    );
}

export default PilihLevel;