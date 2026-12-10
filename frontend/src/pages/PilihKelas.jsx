import { useNavigate } from 'react-router-dom';
import { grades } from '../data/curriculum';

function PilihKelas() {
    const navigate = useNavigate();

    return (
    <div>
        <h1>Pilih Kelas</h1>
        {grades.map((g) => (
        <button key={g.id} onClick={() => navigate(`/kelas/${g.number}/level`)}>
            {g.name}
        </button>
        ))}
    </div>
    );
}

export default PilihKelas;