// TODO(Level 8): komponen TANPA props. Ambil :id lewat useParams, cari
// pengguna di `daftarPengguna` (dari '../data'), lalu render:
// - kalau ketemu: teks "Pengguna #{id}" dan <h2>{nama pengguna}</h2>,
// - kalau tidak: "Pengguna tidak ditemukan".

import { useParams } from "react-router-dom"
import { daftarPengguna } from "../data"

// Lihat SOAL.md untuk kontrak lengkap.
export function DetailPengguna() {
  const {id} = useParams()
  const pengguna = daftarPengguna.find((p) => p.id === Number(id))

  if (!pengguna) {
    return <p>Pengguna tidak ditemukan</p>
  }

  return (
    <div>
      <p>Pengguna #{pengguna.id}</p>
      <h2>{pengguna.nama}</h2>
    </div>
  )
}
