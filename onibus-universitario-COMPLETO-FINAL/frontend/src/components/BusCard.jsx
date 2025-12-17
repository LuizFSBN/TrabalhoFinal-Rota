import { FaBusAlt, FaClock, FaUsers } from "react-icons/fa";

export default function BusCard({ bus }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      <div className="flex items-center gap-3 mb-3">
        <FaBusAlt className="text-blue-600 text-3xl" />
        <h2 className="text-lg font-semibold">{bus.name}</h2>
      </div>

      <p className="text-gray-600 mb-2">
        <strong>Rota:</strong> {bus.route}
      </p>

      <div className="flex items-center gap-2 text-gray-600 mb-2">
        <FaClock />
        <span>
          {bus.departureTime} - {bus.arrivalTime}
        </span>
      </div>

      <div className="flex items-center gap-2 text-gray-600">
        <FaUsers />
        <span>{bus.availableSeats} vagas disponíveis</span>
      </div>

      <span
        className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${
          bus.status === "AVAILABLE"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {bus.status}
      </span>
    </div>
  );
}
