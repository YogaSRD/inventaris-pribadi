import { formatRupiah } from '../utils/formatRupiah';

const KELAS_KONDISI = {
  'Baik': 'badge-baik',
  'Rusak Ringan': 'badge-rusak-ringan',
  'Rusak Berat': 'badge-rusak-berat',
};

function DaftarBarang({ daftarBarang, onUbahJumlah, onHapus }) {
  if (daftarBarang.length === 0) {
    return <p className="kosong">Tidak ada barang untuk ditampilkan.</p>;
  }

  return (
    <ul className="daftar-barang">
      {daftarBarang.map((barang) => (
        <li key={barang.id} className="item-barang">
          <div className="info-barang">
            <strong>{barang.nama}</strong>
            <span className={`badge ${KELAS_KONDISI[barang.kondisi]}`}>{barang.kondisi}</span>
            <span>{barang.kategori} · {formatRupiah(barang.harga)} / unit</span>
          </div>

          <div className="atur-jumlah">
            <button
              type="button"
              className="tombol-jumlah"
              aria-label={`Kurangi jumlah ${barang.nama}`}
              disabled={barang.jumlah === 1}
              onClick={() => onUbahJumlah(barang.id, -1)}
            >
              −
            </button>
            <span>{barang.jumlah}</span>
            <button
              type="button"
              className="tombol-jumlah"
              aria-label={`Tambah jumlah ${barang.nama}`}
              onClick={() => onUbahJumlah(barang.id, 1)}
            >
              +
            </button>
          </div>

          <div className="subtotal">{formatRupiah(barang.jumlah * barang.harga)}</div>

          <button
            type="button"
            className="tombol-hapus"
            onClick={() => onHapus(barang.id)}
          >
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}

export default DaftarBarang;
