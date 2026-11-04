// TODO(Level 9): komponen TANPA props untuk errorElement. Ambil error lewat
// useRouteError (dari 'react-router-dom'):
// - kalau isRouteErrorResponse(error) dan status 404: render
//   <h1>404 — Halaman tidak ditemukan</h1>,
// - selain itu: render <h1>Terjadi kesalahan</h1>.
// Sertakan juga <Link to="/">Kembali ke beranda</Link>.

import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom"

// Lihat SOAL.md untuk kontrak lengkap.
export function ErrorPage() {
  const err = useRouteError()
  if (isRouteErrorResponse(err) && err.status==404) {
    return (
      <div>
        <h1>404 — Halaman tidak ditemukan</h1>
        <Link to={"/"}>Kembali ke beranda</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Terjadi kesalahan</h1>
      <Link to={"/"}>Kembali ke beranda</Link>
    </div>
  )
}
