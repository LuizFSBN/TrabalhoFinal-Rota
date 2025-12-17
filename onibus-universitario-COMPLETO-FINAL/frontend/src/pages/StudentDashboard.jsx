import { useEffect, useState } from "react";
import api from "../services/api";
import BusCard from "../components/BusCard";
import { FaBus } from "react-icons/fa";

export default function StudentDashboard() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    api.get("/buses").then(res => setBuses(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaBus className="text-blue-600 text-4xl" />
        <h1 className="text-2xl font-bold">
          Acompanhamento do Ônibus Escolar
        </h1>
      </div>

      {buses.length === 0 ? (
        <p className="text-gray-600">Nenhum ônibus disponível.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {buses.map(bus => (
            <BusCard key={bus._id} bus={bus} />
          ))}
        </div>
      )}
    </div>
  );
}
