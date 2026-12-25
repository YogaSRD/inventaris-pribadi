import { DAFTAR_KATEGORI } from '../data/pilihan';

function FilterBarang({ kataKunci, onUbahKataKunci, kategori, onUbahKategori }) {
  return (
    <div className="filter-barang">
      <input
        className="input"
        type="text"
        placeholder="Cari nama barang..."
        aria-label="Cari nama barang"
        value={kataKunci}
        onChange={(e) => onUbahKataKunci(e.target.value)}
      />
      <select
        className="input"
        aria-label="Filter kategori"
        value={kategori}
        onChange={(e) => onUbahKategori(e.target.value)}
      >
        <option value="Semua">Semua kategori</option>
        {DAFTAR_KATEGORI.map((pilihan) => (
          <option key={pilihan} value={pilihan}>{pilihan}</option>
        ))}
      </select>
    </div>
  );
}

export default FilterBarang;
