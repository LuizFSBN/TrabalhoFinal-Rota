import { useEffect, useState } from "react";
import api from "../services/api";
import { FaBusAlt, FaPlus, FaTrash } from "react-icons/fa";

export default function AdminDashboard() {
  const [buses, setBuses] = useState([]);
  const [name, setName] = useState("");

  async function loadBuses() {
    const res = await api.get("/buses");
    setBuses(res.data);
  }

  async function createBus() {
    if (!name) return;

    await api.post("/buses", {
      name,
      route: "Campus → Centro",
      departureTime: "07:00",
      arrivalTime: "08:00",
      availableSeats: 20,
    });

    setName("");
    loadBuses();
  }

  async function deleteBus(id) {
    await api.delete(`/buses/${id}`);
    loadBuses();
  }

  useEffect(() => {
    loadBuses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaBusAlt className="text-blue-600 text-4xl" />
        <h1 className="text-2xl font-bold">Painel Administrativo</h1>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6 flex gap-2">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nome do ônibus"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={createBus}
          className="bg-green-600 text-white px-4 rounded flex items-center gap-2"
        >
          <FaPlus /> Criar
        </button>
      </div>

      <div className="bg-white rounded shadow">
        {buses.map(bus => (
          <div
            key={bus._id}
            className="flex justify-between items-center border-b p-4"
          >
            <span className="font-medium">{bus.name}</span>
            <button
              onClick={() => deleteBus(bus._id)}
              className="text-red-600 hover:text-red-800 flex items-center gap-1"
            >
              <FaTrash /> Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
