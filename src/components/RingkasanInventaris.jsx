import { formatRupiah } from '../utils/formatRupiah';

function RingkasanInventaris({ daftarBarang }) {
  const totalUnit = daftarBarang.reduce((total, barang) => total + barang.jumlah, 0);
  const totalNilai = daftarBarang.reduce(
    (total, barang) => total + barang.jumlah * barang.harga,
    0
  );
  const jumlahRusak = daftarBarang.filter((barang) => barang.kondisi !== 'Baik').length;

  return (
    <section className="ringkasan">
      <div className="kotak-ringkasan">
        <p>Jenis barang</p>
        <strong>{daftarBarang.length}</strong>
      </div>
      <div className="kotak-ringkasan">
        <p>Total unit</p>
        <strong>{totalUnit}</strong>
      </div>
      <div className="kotak-ringkasan">
        <p>Total nilai</p>
        <strong>{formatRupiah(totalNilai)}</strong>
      </div>
      <div className="kotak-ringkasan">
        <p>Jenis barang rusak</p>
        <strong>{jumlahRusak}</strong>
      </div>
    </section>
  );
}

export default RingkasanInventaris;
