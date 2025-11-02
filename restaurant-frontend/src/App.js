import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import CommandesEmploye from "./pages/Commandes";
import Dashboard from "./pages/admin/Dashboard"; // Importer Dashboard

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/employe/commandes" element={<CommandesEmploye />} />
        <Route path="/admin/dashboard" element={<Dashboard />} /> {/* Utiliser Dashboard */}
      </Routes>
    </BrowserRouter>
  );
}