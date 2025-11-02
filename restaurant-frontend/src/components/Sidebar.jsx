import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8">Admin</h1>
      <nav className="flex flex-col gap-2">
        <Link to="/admin/dashboard" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
        <Link to="/admin/produits" className="hover:bg-gray-700 p-2 rounded">Produits</Link>
        <Link to="/admin/commandes" className="hover:bg-gray-700 p-2 rounded">Commandes</Link>
        <Link to="/admin/utilisateurs" className="hover:bg-gray-700 p-2 rounded">Utilisateurs</Link>
      </nav>
    </div>
  );
}
