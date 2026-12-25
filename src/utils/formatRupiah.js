// Mengubah angka menjadi format rupiah, contoh: 7500000 -> Rp 7.500.000
// \u00A0 adalah spasi yang tidak terpotong ke baris baru di layar sempit
export function formatRupiah(angka) {
  return `Rp\u00A0${angka.toLocaleString('id-ID')}`;
}
