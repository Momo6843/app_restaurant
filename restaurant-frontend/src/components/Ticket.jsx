import React from "react";

const Ticket = ({ items, onRemove, total, type, setType, onSubmit }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow space-y-4">
      <h2 className="font-bold text-xl">Ticket</h2>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <span>{item.name} x {item.quantity}</span>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => onRemove(item.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div>
        <label className="block mb-1 font-semibold">Type de commande :</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded px-2 py-1 w-full"
        >
          <option value="sur place">Sur place</option>
          <option value="à emporter">À emporter</option>
        </select>
      </div>

      <div className="font-bold text-lg">Total : {total} €</div>

      <button
        className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        onClick={onSubmit}
        disabled={items.length === 0}
      >
        Valider la commande
      </button>
    </div>
  );
};

export default Ticket;
