// TODO(Level 3): komponen TANPA props. Render <form> berisi input berlabel
// "Nama", tombol submit "Masuk", dan tombol (type="button") "Kembali".
// - submit: cegah reload, lalu pindah ke "/dashboard" lewat useNavigate,
// - "Kembali": kembali satu langkah di history (navigate(-1)).

import { useNavigate } from "react-router-dom"

// Lihat SOAL.md untuk kontrak lengkap.
export function FormMasuk() {
  let navigate = useNavigate()

  return <form onSubmit={(e) => {
    e.preventDefault()
    navigate("/dashboard")
  }}>
    <label>Nama
      <input type="text" />
    </label>
    <button type="submit">Masuk</button>
    <button type="button" onClick={() => {
      navigate(-1)
    }}>Kembali</button>
  </form>
}
