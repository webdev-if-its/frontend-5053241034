// TODO(Level 9): komponen TANPA props — layout utama seluruh aplikasi.

import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

// Render <Navbar /> (Level 2) lalu <Outlet /> (dari 'react-router-dom').
export function RootLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  )
}
