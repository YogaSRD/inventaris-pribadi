import { useState } from 'react';
import { DAFTAR_KATEGORI, DAFTAR_KONDISI } from '../data/pilihan';

const FORM_KOSONG = {
  nama: '',
  kategori: DAFTAR_KATEGORI[0],
  jumlah: '1',
  harga: '',
  kondisi: DAFTAR_KONDISI[0],
};

function FormBarang({ onTambah }) {
  const [form, setForm] = useState(FORM_KOSONG);
  const [galat, setGalat] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nama = form.nama.trim();
    const jumlah = Number(form.jumlah);
    const harga = Number(form.harga);

    if (nama === '' || nama.length > 50) {
      setGalat('Nama barang wajib diisi, maksimal 50 karakter.');
      return;
    }
    if (!Number.isInteger(jumlah) || jumlah < 1) {
      setGalat('Jumlah harus bilangan bulat minimal 1.');
      return;
    }
    if (form.harga === '' || !Number.isInteger(harga) || harga < 0) {
      setGalat('Harga harus bilangan bulat minimal 0.');
      return;
    }

    onTambah({
      id: Date.now(),
      nama,
      kategori: form.kategori,
      jumlah,
      harga,
      kondisi: form.kondisi,
    });

    setForm(FORM_KOSONG);
    setGalat('');
  };

  return (
    <form className="form-barang" onSubmit={handleSubmit} noValidate>
      <div className="kolom kolom-lebar">
        <label htmlFor="nama">Nama barang</label>
        <input
          id="nama"
          name="nama"
          className="input"
          type="text"
          placeholder="Contoh: Laptop ASUS"
          value={form.nama}
          onChange={handleChange}
        />
      </div>

      <div className="kolom">
        <label htmlFor="kategori">Kategori</label>
        <select
          id="kategori"
          name="kategori"
          className="input"
          value={form.kategori}
          onChange={handleChange}
        >
          {DAFTAR_KATEGORI.map((kategori) => (
            <option key={kategori} value={kategori}>{kategori}</option>
          ))}
        </select>
      </div>

      <div className="kolom">
        <label htmlFor="kondisi">Kondisi</label>
        <select
          id="kondisi"
          name="kondisi"
          className="input"
          value={form.kondisi}
          onChange={handleChange}
        >
          {DAFTAR_KONDISI.map((kondisi) => (
            <option key={kondisi} value={kondisi}>{kondisi}</option>
          ))}
        </select>
      </div>

      <div className="kolom kolom-lebar">
        <label htmlFor="jumlah">Jumlah</label>
        <input
          id="jumlah"
          name="jumlah"
          className="input"
          type="number"
          min="1"
          value={form.jumlah}
          onChange={handleChange}
        />
      </div>

      <div className="kolom kolom-lebar">
        <label htmlFor="harga">Harga satuan (Rp)</label>
        <input
          id="harga"
          name="harga"
          className="input"
          type="number"
          min="0"
          placeholder="Contoh: 7500000"
          value={form.harga}
          onChange={handleChange}
        />
      </div>

      {galat && <p className="galat">{galat}</p>}

      <button className="tombol" type="submit">Tambah Barang</button>
    </form>
  );
}

export default FormBarang;
