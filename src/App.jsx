import { useEffect, useState } from 'react';
import './App.css';
import FormBarang from './components/FormBarang';
import DaftarBarang from './components/DaftarBarang';
import RingkasanInventaris from './components/RingkasanInventaris';

const KUNCI_PENYIMPANAN = 'inventaris-pribadi';

// Membaca data dari localStorage; jika kosong atau rusak, mulai dari daftar kosong
function bacaData() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_PENYIMPANAN));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function App() {
  const [daftarBarang, setDaftarBarang] = useState(bacaData);

  useEffect(() => {
    localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(daftarBarang));
  }, [daftarBarang]);

  const tambahBarang = (barangBaru) => {
    setDaftarBarang([...daftarBarang, barangBaru]);
  };

  const ubahJumlah = (id, selisih) => {
    setDaftarBarang(
      daftarBarang.map((barang) =>
        barang.id === id
          ? { ...barang, jumlah: Math.max(1, barang.jumlah + selisih) }
          : barang
      )
    );
  };

  const hapusBarang = (id) => {
    setDaftarBarang(daftarBarang.filter((barang) => barang.id !== id));
  };

  return (
    <main className="wadah">
      <header className="header-app">
        <h1>Inventaris Pribadi</h1>
        <p>Catat barang milikmu, jumlahnya, kondisinya, dan total nilainya.</p>
      </header>

      <RingkasanInventaris daftarBarang={daftarBarang} />

      <section className="kartu">
        <h2>Tambah Barang</h2>
        <FormBarang onTambah={tambahBarang} />
      </section>

      <section className="kartu">
        <h2>Daftar Barang</h2>
        <DaftarBarang
          daftarBarang={daftarBarang}
          onUbahJumlah={ubahJumlah}
          onHapus={hapusBarang}
        />
      </section>
    </main>
  );
}

export default App;
