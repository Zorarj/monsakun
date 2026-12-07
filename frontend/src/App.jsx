import { useState, useEffect } from 'react';

function App() {
  const [pesan, setPesan] = useState('Memuat...');

  useEffect(() => {
    fetch('http://localhost:5000/api/hello')
      .then((res) => res.json())
      .then((data) => setPesan(data.pesan))
      .catch(() => setPesan('Gagal terhubung ke backend'));
  }, []);

  return (
    <div>
      <h1>Monsakun</h1>
      <p>{pesan}</p>
    </div>
  );
}

export default App;